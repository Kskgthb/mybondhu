-- ============================================================================
-- STRICT RAZORPAY PAYMENT GATE FOR 6-DIGIT COMPLETION CODE
-- Run this script once in your Supabase SQL Editor
-- ============================================================================

-- 1. Add Razorpay tracking columns to public.tasks
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'tasks' AND column_name = 'razorpay_order_id') THEN
    ALTER TABLE public.tasks ADD COLUMN razorpay_order_id TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'tasks' AND column_name = 'razorpay_payment_id') THEN
    ALTER TABLE public.tasks ADD COLUMN razorpay_payment_id TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'tasks' AND column_name = 'razorpay_signature') THEN
    ALTER TABLE public.tasks ADD COLUMN razorpay_signature TEXT;
  END IF;
END $$;

-- 2. Block direct client tampering on payment & verification fields
CREATE OR REPLACE FUNCTION public.protect_task_payment_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  -- Allow service_role (Edge Functions) and SECURITY DEFINER RPCs (postgres)
  IF current_user IN ('authenticated', 'anon') THEN
    IF NEW.payment_status IS DISTINCT FROM OLD.payment_status
       OR NEW.payment_verified IS DISTINCT FROM OLD.payment_verified
       OR NEW.payment_verified_at IS DISTINCT FROM OLD.payment_verified_at
       OR NEW.razorpay_order_id IS DISTINCT FROM OLD.razorpay_order_id
       OR NEW.razorpay_payment_id IS DISTINCT FROM OLD.razorpay_payment_id
       OR NEW.razorpay_signature IS DISTINCT FROM OLD.razorpay_signature
       OR NEW.code_verified IS DISTINCT FROM OLD.code_verified
       OR NEW.code_verified_at IS DISTINCT FROM OLD.code_verified_at
    THEN
      RAISE EXCEPTION 'Direct modification of payment or verification fields is not permitted';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS tr_protect_task_payment_fields ON public.tasks;
CREATE TRIGGER tr_protect_task_payment_fields
  BEFORE UPDATE ON public.tasks
  FOR EACH ROW
  EXECUTE FUNCTION public.protect_task_payment_fields();

-- 3. Restrict direct SELECT access to completion_code column on task_assignments
-- Wait: explicit column grants ensure normal task_assignments queries still work
-- while making SELECT completion_code via PostgREST/DevTools strictly impossible!
REVOKE SELECT ON public.task_assignments FROM anon, authenticated;
GRANT SELECT (
  id,
  task_id,
  bondhu_id,
  status,
  accepted_at,
  started_at,
  completed_at,
  code_generated_at,
  proof_url,
  created_at
) ON public.task_assignments TO anon, authenticated;

-- 4. SECURITY DEFINER RPC: strictly returns 6-digit completion_code ONLY AFTER payment
CREATE OR REPLACE FUNCTION public.get_task_completion_code(p_task_id UUID)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID;
  v_task tasks%ROWTYPE;
  v_code TEXT;
  v_is_admin BOOLEAN;
BEGIN
  v_uid := auth.uid();
  IF v_uid IS NULL THEN
    RETURN NULL;
  END IF;

  SELECT * INTO v_task FROM public.tasks WHERE id = p_task_id;
  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  SELECT (role = 'admin') INTO v_is_admin FROM public.profiles WHERE id = v_uid;

  -- Only the task poster (or admin) can request the completion code
  IF v_task.poster_id != v_uid AND NOT COALESCE(v_is_admin, false) THEN
    RETURN NULL;
  END IF;

  -- Strictly gate: for online payment tasks, payment MUST be completed/verified via Razorpay first
  IF COALESCE(v_task.payment_method, 'online') != 'cash'
     AND COALESCE(v_task.payment_status, 'pending') != 'completed'
     AND NOT COALESCE(v_task.payment_verified, false)
  THEN
    RETURN NULL;
  END IF;

  SELECT completion_code INTO v_code
  FROM public.task_assignments
  WHERE task_id = p_task_id
  LIMIT 1;

  RETURN v_code;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_task_completion_code(UUID) TO authenticated;
