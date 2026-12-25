-- =====================================================================
-- SUPABASE DATABASE SETUP FOR DRASHTI & KEVAL WEDDING INVITATION
-- Run this SQL in your Supabase Dashboard -> SQL Editor -> New Query
-- =====================================================================

-- 1. RSVPs & Blessings Table
CREATE TABLE IF NOT EXISTS public.rsvps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  guest_name TEXT NOT NULL,
  attending TEXT NOT NULL CHECK (attending IN ('yes', 'no')),
  guests_count INTEGER NOT NULL DEFAULT 1,
  event_guest_counts JSONB NOT NULL DEFAULT '{}'::jsonb,
  blessing_message TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.rsvps
  ADD COLUMN IF NOT EXISTS event_guest_counts JSONB NOT NULL DEFAULT '{}'::jsonb;

-- 2. Golden Lantern Wishes Table
CREATE TABLE IF NOT EXISTS public.lantern_wishes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  wish_text TEXT NOT NULL,
  guest_name TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 3. Sent WhatsApp Invitations Tracking Table (Admin Only)
CREATE TABLE IF NOT EXISTS public.sent_invitations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  guest_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'gu',
  event_group TEXT NOT NULL DEFAULT 'all',
  sent_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.sent_invitations
  ADD COLUMN IF NOT EXISTS event_group TEXT NOT NULL DEFAULT 'all';

-- =====================================================================
-- TABLE PRIVILEGES (Required for Supabase Publishable Keys)
-- =====================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT INSERT ON public.rsvps TO anon, authenticated;
GRANT SELECT, DELETE ON public.rsvps TO authenticated;

GRANT INSERT, SELECT ON public.lantern_wishes TO anon, authenticated;
GRANT DELETE ON public.lantern_wishes TO authenticated;

GRANT ALL ON public.sent_invitations TO authenticated;

-- =====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================================

ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lantern_wishes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sent_invitations ENABLE ROW LEVEL SECURITY;

-- RSVPs: Anyone (guests) can submit an RSVP; only logged-in Admin can view or delete
CREATE POLICY "Allow public insert on rsvps"
  ON public.rsvps FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated admin select on rsvps"
  ON public.rsvps FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated admin delete on rsvps"
  ON public.rsvps FOR DELETE
  TO authenticated
  USING (true);

-- Lantern Wishes: Anyone can release a lantern & read count; only logged-in Admin can delete
CREATE POLICY "Allow public insert on lantern_wishes"
  ON public.lantern_wishes FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public select on lantern_wishes"
  ON public.lantern_wishes FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow authenticated admin delete on lantern_wishes"
  ON public.lantern_wishes FOR DELETE
  TO authenticated
  USING (true);

-- Sent Invitations: Only logged-in Admin can view, add, or delete
CREATE POLICY "Allow authenticated admin all on sent_invitations"
  ON public.sent_invitations FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);
