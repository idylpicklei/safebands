import type { NextConfig } from "next";

function sanitizeEnv(value?: string): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function supabaseProjectRefFromDatabaseUrl(databaseUrl?: string): string | undefined {
  const url = sanitizeEnv(databaseUrl);
  if (!url) return undefined;

  const direct = url.match(/@db\.([^.]+)\.supabase\.co/);
  if (direct) return direct[1];

  const pooler = url.match(/\/\/postgres\.([a-z0-9]+):/i);
  if (pooler) return pooler[1];

  return undefined;
}

function supabaseUrlFromDatabaseUrl(databaseUrl?: string): string | undefined {
  const ref = supabaseProjectRefFromDatabaseUrl(databaseUrl);
  return ref ? `https://${ref}.supabase.co` : undefined;
}

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_SUPABASE_URL:
      sanitizeEnv(process.env.NEXT_PUBLIC_SUPABASE_URL) ??
      supabaseUrlFromDatabaseUrl(process.env.DATABASE_URL) ??
      "",
  },
};

export default nextConfig;