import { env } from "cloudflare:workers";
import { makeCaptcha } from "@/lib/captcha";
import { clientId, hash, json, rateLimit, sameOrigin } from "@/lib/security";
export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Richiesta non consentita." }, 403);
  if (!await rateLimit(request, "challenge", 15)) return json({ error: "Troppi tentativi. Riprova tra dieci minuti." }, 429, { "Retry-After": "600" });
  const { answer, svg } = makeCaptcha(), id = crypto.randomUUID();
  const now = Date.now();
  await env.DB!.prepare("DELETE FROM challenges WHERE expires < ?").bind(now).run();
  await env.DB!.prepare("INSERT INTO challenges (id, answer_hash, expires, client) VALUES (?, ?, ?, ?)").bind(id, await hash("captcha:" + id + ":" + answer), now + 180000, await clientId(request)).run();
  return json({ id, image: "data:image/svg+xml;base64," + btoa(svg) });
}
