import { env } from "cloudflare:workers";
const encoder = new TextEncoder();
const cookieName = "portfolio_admin";
async function signingKey() {
  return crypto.subtle.importKey("raw", encoder.encode(env.ADMIN_PASSWORD_HASH), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
export async function validAdmin(cookieHeader: string | null) {
  if (!env.ADMIN_PASSWORD_HASH) return false;
  const value = cookieHeader?.split(";").map(s => s.trim()).find(s => s.startsWith(cookieName + "="))?.slice(cookieName.length + 1);
  if (!value || value.length > 200) return false;
  const [expiry, nonce, signature] = value.split(".");
  if (!/^\d{13}$/.test(expiry || "") || Number(expiry) <= Date.now() || Number(expiry) > Date.now() + 28800000 || !/^[a-f0-9-]{36}$/.test(nonce || "") || !/^[a-f0-9]{64}$/.test(signature || "")) return false;
  return crypto.subtle.verify("HMAC", await signingKey(), Uint8Array.from(signature.match(/../g)!, s => parseInt(s, 16)), encoder.encode(expiry + "." + nonce));
}
export async function adminCookie(request: Request) {
  const message = `${Date.now() + 28800000}.${crypto.randomUUID()}`;
  const signature = await crypto.subtle.sign("HMAC", await signingKey(), encoder.encode(message));
  const hex = Array.from(new Uint8Array(signature), b => b.toString(16).padStart(2, "0")).join("");
  return `${cookieName}=${message}.${hex}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800${new URL(request.url).protocol === "https:" ? "; Secure" : ""}`;
}
export async function validPassword(password: string) {
  if (!env.ADMIN_PASSWORD_HASH) return false;
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(password));
  const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
  let difference = hex.length ^ env.ADMIN_PASSWORD_HASH.length;
  for (let i = 0; i < hex.length; i++) difference |= hex.charCodeAt(i) ^ (env.ADMIN_PASSWORD_HASH.charCodeAt(i) || 0);
  return difference === 0;
}
