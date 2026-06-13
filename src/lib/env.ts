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

/** Supports direct (@db.ref.supabase.co) and pooler (postgres.ref@*.pooler.supabase.com) URLs. */
export function supabaseProjectRefFromDatabaseUrl(databaseUrl?: string): string | undefined {
  const url = sanitizeEnv(databaseUrl);
  if (!url) return undefined;

  const direct = url.match(/@db\.([^.]+)\.supabase\.co/);
  if (direct) return direct[1];

  const pooler = url.match(/\/\/postgres\.([a-z0-9]+):/i);
  if (pooler) return pooler[1];

  return undefined;
}

export function supabaseUrlFromDatabaseUrl(databaseUrl?: string): string | undefined {
  const ref = supabaseProjectRefFromDatabaseUrl(databaseUrl);
  return ref ? `https://${ref}.supabase.co` : undefined;
}

export function getSupabaseUrl(): string {
  return (
    sanitizeEnv(process.env.NEXT_PUBLIC_SUPABASE_URL) ??
    supabaseUrlFromDatabaseUrl(process.env.DATABASE_URL) ??
    "https://placeholder.supabase.co"
  );
}

export function getSupabaseAnonKey(): string {
  return (
    sanitizeEnv(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) ??
    sanitizeEnv(process.env.SUPABASE_ANON_KEY) ??
    ""
  );
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseAnonKey().length > 0;
}

export function isPoolerDatabaseUrl(databaseUrl?: string): boolean {
  const url = sanitizeEnv(databaseUrl);
  return !!url?.includes("pooler.supabase.com");
}

/** Port 6543 = Supabase transaction pooler (PgBouncer). */
export function isTransactionPooler(databaseUrl?: string): boolean {
  const url = sanitizeEnv(databaseUrl ?? process.env.DATABASE_URL);
  return !!url?.includes("pooler.supabase.com:6543");
}

export function getDatabaseUrl(): string {
  const url = sanitizeEnv(process.env.DATABASE_URL);
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }

  if (isTransactionPooler(url) && !url.includes("pgbouncer=true")) {
    const parsed = new URL(url);
    parsed.searchParams.set("pgbouncer", "true");
    return parsed.toString();
  }

  return url;
}