import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables.\n" +
    "Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file or Netlify environment settings."
  );
}

// Extract project ref from the ANON KEY JWT (not the URL hostname),
// because the two must match for Supabase token refresh to work correctly.
// The URL hostname and JWT ref MUST refer to the same Supabase project.
function getProjectRefFromKey(key: string): string {
  try {
    const payload = JSON.parse(atob(key.split('.')[1]));
    return payload.ref || new URL(supabaseUrl).hostname.split('.')[0];
  } catch {
    return new URL(supabaseUrl).hostname.split('.')[0];
  }
}

const projectRef = getProjectRefFromKey(supabaseAnonKey);

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Persist session in localStorage so it survives tab/browser close
    persistSession: true,
    // storageKey derived from the JWT ref so it stays consistent
    // even if the project URL changes (e.g. custom domains)
    storageKey: `sb-${projectRef}-auth-token`,
    // Automatically refresh the JWT before it expires
    autoRefreshToken: true,
    // Detect OAuth callback tokens in the URL
    detectSessionInUrl: true,
    // Use implicit flow — PKCE uses sessionStorage for code verifiers
    // which gets wiped when the browser closes, causing session loss on reopen
    flowType: 'implicit',
  },
});
