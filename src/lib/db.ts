import postgres from "postgres";
import { getDatabaseUrl, isPoolerDatabaseUrl } from "@/lib/env";
import type { AddTrackerFormData, Tracker, TrackerStatus } from "@/types/tracker";

type TrackerRow = {
  id: string;
  child_name: string;
  device_serial: string;
  battery_percent: number | null;
  status: TrackerStatus;
  last_seen: string | null;
};

function mapRow(row: TrackerRow): Tracker {
  return {
    id: row.id,
    childName: row.child_name,
    deviceSerial: row.device_serial,
    batteryPercent: row.battery_percent,
    status: row.status,
    lastSeen: row.last_seen ?? undefined,
  };
}

let sql: ReturnType<typeof postgres> | null = null;
let trackersTableReady = false;

function getSql() {
  if (!sql) {
    sql = postgres(getDatabaseUrl(), {
      ssl: "require",
      prepare: false,
      max: isPoolerDatabaseUrl(process.env.DATABASE_URL) ? 1 : 10,
      idle_timeout: 20,
      connect_timeout: 10,
    });
  }
  return sql;
}

async function ensureTrackersTable() {
  if (trackersTableReady) return;

  const db = getSql();
  await db`
    CREATE TABLE IF NOT EXISTS public.trackers (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL,
      child_name TEXT NOT NULL,
      device_serial TEXT NOT NULL UNIQUE,
      battery_percent INTEGER,
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'charging', 'offline')),
      last_seen TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  trackersTableReady = true;
}

export async function fetchTrackersForUser(userId: string): Promise<Tracker[]> {
  await ensureTrackersTable();
  const rows = await getSql()<TrackerRow[]>`
    SELECT id, child_name, device_serial, battery_percent, status, last_seen
    FROM public.trackers
    WHERE user_id = ${userId}
    ORDER BY created_at DESC
  `;
  return rows.map(mapRow);
}

export async function insertTracker(
  userId: string,
  formData: AddTrackerFormData
): Promise<Tracker> {
  await ensureTrackersTable();
  const rows = await getSql()<TrackerRow[]>`
    INSERT INTO public.trackers (user_id, child_name, device_serial, battery_percent, status, last_seen)
    VALUES (${userId}, ${formData.childName}, ${formData.deviceSerial}, 100, 'active', 'Just now')
    RETURNING id, child_name, device_serial, battery_percent, status, last_seen
  `;
  return mapRow(rows[0]);
}