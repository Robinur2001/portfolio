import { env } from "cloudflare:workers";
import { clientId, contactBundle, contactSession, hash, json, rateLimit, sameOrigin, sessionCookie, smallBody } from "@/lib/security";
export async function GET(request: Request) {
  if (!await contactSession(request)) return json({ error: "Completa prima la verifica." }, 403);
  const { email, phone } = await contactBundle(); return json({ email, phone });
}
export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Richiesta non consentita." }, 403);
  if (!await rateLimit(request, "verify", 20)) return json({ error: "Troppi tentativi. Riprova tra dieci minuti." }, 429);
  const text = await smallBody(request, 512);
  if (text === null) return json({ error: "Richiesta non valida." }, 413);
  let input; try { input = JSON.parse(text); } catch { return json({ error: "Richiesta non valida." }, 400); }
  if (typeof input.id !== "string" || typeof input.answer !== "string" || !/^[a-f0-9-]{36}$/.test(input.id) || !/^[a-z0-9]{6}$/i.test(input.answer)) return json({ error: "Inserisci i sei caratteri dell’immagine." }, 400);
  // DELETE RETURNING atomically consumes each challenge even when the answer is wrong.
  const row = await env.DB!.prepare("DELETE FROM challenges WHERE id = ? AND client = ? RETURNING answer_hash, expires").bind(input.id, await clientId(request)).first<{ answer_hash: string; expires: number }>();
  if (!row || row.expires < Date.now() || row.answer_hash !== await hash("captcha:" + input.id + ":" + input.answer.toUpperCase())) return json({ error: "Codice errato o scaduto. Prova con la nuova immagine." }, 400);
  const { email, phone } = await contactBundle();
  return json({ email, phone }, 200, { "Set-Cookie": await sessionCookie(request) });
}
