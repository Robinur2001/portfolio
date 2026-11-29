import { adminCookie, validPassword } from "@/lib/admin";
import { json, rateLimit, sameOrigin, smallBody } from "@/lib/security";
export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Richiesta non consentita." }, 403);
  if (!await rateLimit(request, "admin-login", 5)) return json({ error: "Troppi tentativi. Riprova tra dieci minuti." }, 429);
  const raw = await smallBody(request, 1000);
  if (raw === null) return json({ error: "Richiesta non valida." }, 400);
  let password: unknown;
  try { password = JSON.parse(raw).password; } catch { return json({ error: "Richiesta non valida." }, 400); }
  if (typeof password !== "string" || password.length > 200 || !await validPassword(password)) return json({ error: "Password non corretta." }, 401);
  return json({ ok: true }, 200, { "Set-Cookie": await adminCookie(request) });
}
