-- Run this in the Supabase SQL editor if the app has not created the table yet.

CREATE TABLE IF NOT EXISTS public.trackers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  child_name TEXT NOT NULL,
  device_serial TEXT NOT NULL UNIQUE,
  battery_percent INTEGER,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'charging', 'offline')),
  last_seen TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS trackers_user_id_idx ON public.trackers (user_id);