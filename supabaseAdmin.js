// lib/supabaseAdmin.js
// Server-only Supabase client using the service role key. Import this ONLY
// inside app/api/** route handlers — never in client components — since the
// service role key bypasses Row Level Security.
//
// Reads either the standard names (manual setup) or the names Vercel's
// Supabase Marketplace integration auto-syncs when deployed via the
// one-click "Deploy to Vercel" button.

import { createClient } from '@supabase/supabase-js';

let _admin = null;

export function supabaseAdmin() {
  if (_admin) return _admin;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error(
      'Missing Supabase server credentials. If you deployed via the one-click button, check Vercel Project Settings → Environment Variables for SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. Otherwise set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY yourself.'
    );
  }

  _admin = createClient(url, serviceKey, {
    auth: { persistSession: false },
  });
  return _admin;
}
