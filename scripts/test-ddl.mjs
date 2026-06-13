import fs from "fs";
import postgres from "postgres";

const env = fs.readFileSync(".env", "utf8");
let url = env.match(/^DATABASE_URL=(.+)$/m)[1].trim();
if ((url.startsWith('"') && url.endsWith('"')) || (url.startsWith("'") && url.endsWith("'"))) {
  url = url.slice(1, -1);
}

const sql = postgres(url, { ssl: "require", prepare: false, max: 1 });

try {
  await sql.unsafe(`
    CREATE TABLE IF NOT EXISTS public.trackers (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL,
      child_name TEXT NOT NULL,
      device_serial TEXT NOT NULL UNIQUE,
      battery_percent INTEGER,
      status TEXT NOT NULL DEFAULT 'active',
      last_seen TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  console.log("CREATE TABLE: OK");
  const rows = await sql`SELECT count(*)::int AS n FROM public.trackers`;
  console.log("SELECT: OK, rows =", rows[0].n);
} catch (error) {
  console.error("FAIL:", error instanceof Error ? error.message : error);
  process.exit(1);
} finally {
  await sql.end();
}
