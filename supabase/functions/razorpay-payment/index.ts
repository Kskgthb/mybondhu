const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-razorpay-signature",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
    status,
  });
}

async function computeHmacHex(secret: string, message: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuffer = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return Array.from(new Uint8Array(sigBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = (Deno.env.get("SUPABASE_URL") ?? "").replace(/\/$/, "");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    const razorpayKeyId = Deno.env.get("RAZORPAY_KEY_ID") ?? "";
    const razorpayKeySecret = Deno.env.get("RAZORPAY_KEY_SECRET") ?? "";

    if (!supabaseUrl || !serviceRoleKey) {
      return jsonResponse({ success: false, error: "Supabase server configuration missing" }, 500);
    }

    if (!razorpayKeyId || !razorpayKeySecret) {
      return jsonResponse(
        {
          success: false,
          error: "Razorpay API keys (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET) are not configured on the server.",
        },
        500
      );
    }

    const url = new URL(req.url);
    const action = url.searchParams.get("action") ?? "";

    // 1. Authenticate caller JWT via Supabase Auth REST API
    const authHeader = req.headers.get("Authorization") ?? "";
    const token = authHeader.replace(/^Bearer\s+/i, "").trim();
    if (!token) {
      return jsonResponse({ success: false, error: "Missing authorization token" }, 401);
    }

    const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        Authorization: `Bearer ${token}`,
        apikey: serviceRoleKey,
      },
    });

    if (!userRes.ok) {
      return jsonResponse({ success: false, error: "Unauthorized" }, 401);
    }

    const user = await userRes.json();
    if (!user?.id) {
      return jsonResponse({ success: false, error: "Unauthorized" }, 401);
    }

    const body = await req.json();
    const basicAuth = "Basic " + btoa(`${razorpayKeyId}:${razorpayKeySecret}`);
    const dbHeaders = {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
    };

    if (action === "create-order") {
      const taskId = String(body?.taskId ?? "").trim();
      if (!taskId) {
        return jsonResponse({ success: false, error: "taskId is required" }, 400);
      }

      // Fetch task strictly from DB — never trust client-supplied amount
      const taskRes = await fetch(
        `${supabaseUrl}/rest/v1/tasks?id=eq.${encodeURIComponent(taskId)}&select=id,title,amount,poster_id,status,payment_status,payment_verified&limit=1`,
        { headers: dbHeaders }
      );

      if (!taskRes.ok) {
        const errText = await taskRes.text();
        console.error("Task lookup failed:", errText);
        return jsonResponse({ success: false, error: "Failed to lookup task" }, 500);
      }

      const taskRows = await taskRes.json();
      const task = Array.isArray(taskRows) ? taskRows[0] : null;
      if (!task) {
        return jsonResponse({ success: false, error: "Task not found" }, 404);
      }

      if (task.poster_id !== user.id) {
        return jsonResponse({ success: false, error: "Only the task poster can pay for this task" }, 403);
      }

      if (!["accepted", "in_progress"].includes(task.status)) {
        return jsonResponse({ success: false, error: "Task must be accepted before payment" }, 400);
      }

      if (task.payment_status === "completed" || task.payment_verified) {
        return jsonResponse({ success: false, error: "Payment already completed for this task" }, 400);
      }

      const amountInPaise = Math.round(Number(task.amount) * 100);
      if (!Number.isFinite(amountInPaise) || amountInPaise < 100) {
        return jsonResponse({ success: false, error: "Invalid task amount (minimum ₹1)" }, 400);
      }

      const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          Authorization: basicAuth,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: amountInPaise,
          currency: "INR",
          receipt: `task_${String(task.id).replace(/-/g, "").slice(0, 32)}`,
          notes: {
            task_id: task.id,
            poster_id: user.id,
            title: String(task.title || "").slice(0, 100),
          },
        }),
      });

      const order = await rzpRes.json();
      if (!rzpRes.ok || !order?.id) {
        console.error("Razorpay order creation failed:", order);
        return jsonResponse(
          { success: false, error: order?.error?.description || "Failed to create Razorpay order" },
          502
        );
      }

      // Bind this Razorpay order ID to the task on the server
      const updateRes = await fetch(
        `${supabaseUrl}/rest/v1/tasks?id=eq.${encodeURIComponent(task.id)}`,
        {
          method: "PATCH",
          headers: { ...dbHeaders, Prefer: "return=minimal" },
          body: JSON.stringify({
            razorpay_order_id: order.id,
            updated_at: new Date().toISOString(),
          }),
        }
      );

      if (!updateRes.ok) {
        const updateErrText = await updateRes.text();
        console.error("Failed to save razorpay_order_id:", updateErrText);
        return jsonResponse(
          {
            success: false,
            error: "Failed to record payment order. Make sure razorpay_payment_gate.sql has been run in SQL Editor.",
          },
          500
        );
      }

      return jsonResponse({
        success: true,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId: razorpayKeyId,
      });
    }

    if (action === "verify-payment") {
      const { razorpay_payment_id, razorpay_order_id, razorpay_signature, taskId } = body ?? {};
      if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature || !taskId) {
        return jsonResponse({ success: false, error: "Missing payment verification fields" }, 400);
      }

      const taskRes = await fetch(
        `${supabaseUrl}/rest/v1/tasks?id=eq.${encodeURIComponent(String(taskId))}&select=id,amount,poster_id,razorpay_order_id,payment_status&limit=1`,
        { headers: dbHeaders }
      );

      if (!taskRes.ok) {
        return jsonResponse({ success: false, error: "Failed to lookup task" }, 500);
      }

      const taskRows = await taskRes.json();
      const task = Array.isArray(taskRows) ? taskRows[0] : null;
      if (!task) {
        return jsonResponse({ success: false, error: "Task not found" }, 404);
      }

      if (task.poster_id !== user.id) {
        return jsonResponse({ success: false, error: "Unauthorized task poster" }, 403);
      }

      if (task.razorpay_order_id !== razorpay_order_id) {
        return jsonResponse({ success: false, error: "Order ID mismatch for this task" }, 400);
      }

      // 1. Verify HMAC-SHA256 signature
      const expectedSig = await computeHmacHex(
        razorpayKeySecret,
        `${razorpay_order_id}|${razorpay_payment_id}`
      );
      if (!timingSafeEqual(expectedSig, String(razorpay_signature))) {
        return jsonResponse({ success: false, error: "Invalid payment signature" }, 400);
      }

      // 2. Cross-check payment status & exact amount directly with Razorpay API
      const payRes = await fetch(
        `https://api.razorpay.com/v1/payments/${encodeURIComponent(String(razorpay_payment_id))}`,
        { headers: { Authorization: basicAuth } }
      );
      const payment = await payRes.json();
      const expectedPaise = Math.round(Number(task.amount) * 100);

      if (
        !payRes.ok ||
        payment?.order_id !== razorpay_order_id ||
        Number(payment?.amount) !== expectedPaise ||
        !["captured", "authorized"].includes(payment?.status)
      ) {
        console.error("Razorpay payment validation mismatch:", payment);
        return jsonResponse({ success: false, error: "Razorpay payment not captured for expected amount" }, 400);
      }

      // 3. Mark payment_status = 'completed' using service_role (unlocks 6-digit code via RPC)
      const markRes = await fetch(
        `${supabaseUrl}/rest/v1/tasks?id=eq.${encodeURIComponent(task.id)}`,
        {
          method: "PATCH",
          headers: { ...dbHeaders, Prefer: "return=minimal" },
          body: JSON.stringify({
            payment_status: "completed",
            razorpay_payment_id,
            razorpay_signature,
            updated_at: new Date().toISOString(),
          }),
        }
      );

      if (!markRes.ok) {
        const markErrText = await markRes.text();
        console.error("Failed to mark payment completed:", markErrText);
        return jsonResponse({ success: false, error: "Database update failed after verification" }, 500);
      }

      return jsonResponse({
        success: true,
        message: "Razorpay payment verified successfully",
      });
    }

    return jsonResponse({ success: false, error: "Invalid action" }, 400);
  } catch (err: any) {
    console.error("razorpay-payment error:", err);
    return jsonResponse({ success: false, error: err?.message || "Internal server error" }, 500);
  }
});
