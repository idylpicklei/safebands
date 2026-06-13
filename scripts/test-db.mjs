import fs from "fs";
import postgres from "postgres";

const env = fs.readFileSync(".env", "utf8");
const match = env.match(/^DATABASE_URL=(.+)$/m);
if (!match) {
  console.error("DATABASE_URL not found");
  process.exit(1);
}

let url = match[1].trim();
if (
  (url.startsWith('"') && url.endsWith('"')) ||
  (url.startsWith("'") && url.endsWith("'"))
) {
  url = url.slice(1, -1);
}

const ref =
  url.match(/\/\/postgres\.([a-z0-9]+):/i)?.[1] ??
  url.match(/@db\.([^.]+)\.supabase\.co/)?.[1];

try {
  const sql = postgres(url, { ssl: "require", prepare: false, max: 1 });
  await sql`SELECT 1 AS ok`;
  await sql.end();
  console.log("DB connection: OK");
  console.log("Project ref:", ref ?? "unknown");
  console.log("Supabase URL:", ref ? `https://${ref}.supabase.co` : "could not derive");
} catch (error) {
  console.error("DB connection failed:", error instanceof Error ? error.message : error);
  process.exit(1);
}
