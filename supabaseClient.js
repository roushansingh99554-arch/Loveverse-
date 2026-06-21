// lib/supabaseClient.js
// Browser-safe Supabase client. Uses the public anon/publishable key only —
// never the service role key. Row Level Security policies (see
// supabase/migrations/) keep writes restricted appropriately.
//
// Reads either the standard NEXT_PUBLIC_SUPABASE_* names (used when you set
// env vars manually) or the names Vercel's Supabase Marketplace integration
// auto-syncs, so this works whether you deployed via the one-click button
// or configured things by hand.

import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;

const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
