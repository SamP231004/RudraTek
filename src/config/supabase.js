const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error(
    'Missing Supabase environment variables: ensure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set in .env'
  );
}

/**
 * Server-side Supabase client using the service role key.
 * This bypasses Row Level Security — all access control is
 * enforced at the application layer (services + middleware).
 */
const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

module.exports = supabase;
