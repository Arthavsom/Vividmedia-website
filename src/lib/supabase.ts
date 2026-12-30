import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://qwvxrqcvnxyigcqhyext.supabase.co';
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_nINn9CwfjH1v0Sa5X7TcPQ_BUWO3wP8';

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
