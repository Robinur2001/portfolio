import { json, sameOrigin } from "@/lib/security";
export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Richiesta non consentita." }, 403);
  return json({ ok: true }, 200, { "Set-Cookie": "portfolio_admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0; Secure" });
}
