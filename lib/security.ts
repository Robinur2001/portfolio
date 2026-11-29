import { validAdmin } from "./admin";
import { env } from "cloudflare:workers";
const encoder = new TextEncoder();
export const noStore = { "Cache-Control": "private, no-store, max-age=0", "X-Content-Type-Options": "nosniff" };
export function json(data: unknown, status = 200, extra: Record<string, string> = {}) {
  return Response.json(data, { status, headers: { ...noStore, ...extra } });
}
export function sameOrigin(request: Request) {
  return request.headers.get("Origin") === new URL(request.url).origin;
}
export async function smallBody(request: Request, max: number) {
  if (Number(request.headers.get("Content-Length")) > max) return null;
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = []; let length = 0;
  while (true) {
    const { done, value } = await reader.read(); if (done) break;
    length += value.byteLength;
    if (length > max) { await reader.cancel(); return null; }
    chunks.push(value);
  }
  const all = new Uint8Array(length); let offset = 0;
  for (const chunk of chunks) { all.set(chunk, offset); offset += chunk.length; }
  return new TextDecoder().decode(all);
}
export async function isOwner(request: Request) { return validAdmin(request.headers.get("Cookie")); }
export async function hash(value: string) {
  if (!env.CONTACT_DATA_KEY) throw new Error("Contact protection is not configured");
  const key = await crypto.subtle.importKey("raw", encoder.encode(env.CONTACT_DATA_KEY), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const result = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return Array.from(new Uint8Array(result), b => b.toString(16).padStart(2, "0")).join("");
}
export async function clientId(request: Request) {
  return hash("client:" + (request.headers.get("cf-connecting-ip") || "local"));
}
export async function rateLimit(request: Request, scope: string, maximum: number) {
  if (!env.DB) return false;
  const now = Math.floor(Date.now() / 1000);
  const id = scope + ":" + await clientId(request);
  const result = await env.DB.prepare(`INSERT INTO rate_limits (id, count, expires) VALUES (?, 1, ?)
    ON CONFLICT(id) DO UPDATE SET count = CASE WHEN expires < ? THEN 1 ELSE count + 1 END,
    expires = CASE WHEN expires < ? THEN ? ELSE expires END RETURNING count`).bind(id, now + 600, now, now, now + 600).first<{ count: number }>();
  // Bounded retention; no plaintext IP addresses are stored.
  await env.DB.prepare("DELETE FROM rate_limits WHERE expires < ?").bind(now - 600).run();
  return !!result && result.count <= maximum;
}
export async function contactSession(request: Request) {
  const cookie = request.headers.get("Cookie")?.split(";").map(s => s.trim()).find(s => s.startsWith("portfolio_contact="))?.slice(18);
  if (!cookie || cookie.length > 160) return false;
  const [expiry, nonce, signature] = cookie.split(".");
  if (!/^\d+$/.test(expiry || "") || Number(expiry) <= Date.now() || Number(expiry) > Date.now() + 901000 || !nonce) return false;
  return signature === await hash("session:" + expiry + ":" + nonce);
}
export async function sessionCookie(request: Request) {
  const expiry = Date.now() + 900000, nonce = crypto.randomUUID();
  const value = expiry + "." + nonce + "." + await hash("session:" + expiry + ":" + nonce);
  return `portfolio_contact=${value}; HttpOnly; SameSite=Strict; Path=/api/; Max-Age=900${new URL(request.url).protocol === "https:" ? "; Secure" : ""}`;
}
export async function contactBundle() {
  // This encrypted server-only module is never imported by a client component.
  const encrypted = (await import("./contact-data.enc.json")).default;
  const keyBytes = Uint8Array.from(env.CONTACT_DATA_KEY.match(/.{2}/g) || [], s => parseInt(s, 16));
  const key = await crypto.subtle.importKey("raw", keyBytes, "AES-GCM", false, ["decrypt"]);
  const bytes = Uint8Array.from(atob(encrypted.data), c => c.charCodeAt(0));
  const iv = Uint8Array.from(atob(encrypted.iv), c => c.charCodeAt(0));
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, bytes);
  return JSON.parse(new TextDecoder().decode(plain)) as { email: string; phone: string; pdf: string; hospitalityPdf: string; englishPdf: string };
}

