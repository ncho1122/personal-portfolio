import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { Pool } from "pg";

export type CommentRow = {
  id: string;
  name: string;
  comment: string;
  avatar_url: string | null;
  created_at: string;
};

export type Db = {
  driver: "supabase" | "postgres";
  listComments(limit: number): Promise<{ comments: CommentRow[]; total: number }>;
  insertComment(input: { name: string; comment: string; avatarUrl: string | null }): Promise<CommentRow>;
  insertContact(input: { name: string; email: string; message: string }): Promise<void>;
  uploadAvatar(bytes: Buffer, mime: string): Promise<string>;
  consumeRateLimit?(keyHash: string, limit: number, windowSeconds: number): Promise<boolean>;
};

// ── Supabase driver ───────────────────────────────────────────
function supabaseDb(url: string, key: string): Db {
  const sb: SupabaseClient = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return {
    driver: "supabase",
    async consumeRateLimit(keyHash, limit, windowSeconds) {
      const { data, error } = await sb.rpc("consume_public_rate_limit", { p_key_hash: keyHash, p_limit: limit, p_window_seconds: windowSeconds });
      if (error) throw error;
      return data === true;
    },
    async listComments(limit) {
      const { data, error, count } = await sb
        .from("comments")
        .select("id, name, comment, avatar_url, created_at", { count: "exact" })
        .order("created_at", { ascending: false })
        .limit(limit);
      if (error) throw error;
      return { comments: (data as CommentRow[]) ?? [], total: count ?? 0 };
    },
    async insertComment({ name, comment, avatarUrl }) {
      const { data, error } = await sb
        .from("comments")
        .insert({ name, comment, avatar_url: avatarUrl })
        .select("id, name, comment, avatar_url, created_at")
        .single();
      if (error) throw error;
      return data as CommentRow;
    },
    async insertContact({ name, email, message }) {
      const { error } = await sb.from("contact_messages").insert({ name, email, message });
      if (error) throw error;
    },
    async uploadAvatar(bytes, mime) {
      const ext = mime.split("/")[1].replace("jpeg", "jpg");
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await sb.storage.from("avatars").upload(path, bytes, { contentType: mime, upsert: false });
      if (error) throw error;
      const { data } = sb.storage.from("avatars").getPublicUrl(path);
      return data.publicUrl;
    },
  };
}

// ── Postgres driver (Neon / Vercel Postgres / any PG) ─────────
let pool: Pool | null = null;
function getPool(conn: string): Pool {
  if (!pool) {
    pool = new Pool({ connectionString: conn, ssl: conn.includes("sslmode=require") ? { rejectUnauthorized: false } : undefined, max: 5 });
  }
  return pool;
}

function postgresDb(conn: string): Db {
  const p = getPool(conn);
  return {
    driver: "postgres",
    async consumeRateLimit(keyHash, limit, windowSeconds) {
      const { rows } = await p.query<{ allowed: boolean }>("select public.consume_public_rate_limit($1, $2, $3) as allowed", [keyHash, limit, windowSeconds]);
      return rows[0]?.allowed === true;
    },
    async listComments(limit) {
      const [{ rows }, cnt] = await Promise.all([
        p.query<CommentRow>(
          "select id, name, comment, avatar_url, created_at from comments order by created_at desc limit $1",
          [limit]
        ),
        p.query<{ count: string }>("select count(*)::int as count from comments"),
      ]);
      return { comments: rows, total: Number(cnt.rows[0]?.count ?? 0) };
    },
    async insertComment({ name, comment, avatarUrl }) {
      const { rows } = await p.query<CommentRow>(
        "insert into comments (name, comment, avatar_url) values ($1,$2,$3) returning id, name, comment, avatar_url, created_at",
        [name, comment, avatarUrl]
      );
      return rows[0];
    },
    async insertContact({ name, email, message }) {
      await p.query("insert into contact_messages (name, email, message) values ($1,$2,$3)", [name, email, message]);
    },
    async uploadAvatar(bytes, mime) {
      // No object storage in plain PG: store as data URL (fine for small avatars).
      return `data:${mime};base64,${bytes.toString("base64")}`;
    },
  };
}

export function getDb(): Db | null {
  const sbUrl = process.env.SUPABASE_URL;
  const sbKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (sbUrl && sbKey) return supabaseDb(sbUrl, sbKey);
  const conn = process.env.DATABASE_URL;
  if (conn) return postgresDb(conn);
  return null;
}

export function isDbConfigured() {
  return Boolean(
    (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) || process.env.DATABASE_URL
  );
}
