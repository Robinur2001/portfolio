import { env } from "cloudflare:workers";
import { z } from "zod";
import { isOwner, json, sameOrigin, smallBody } from "@/lib/security";
const link = z.string().max(500).refine(s => !s || (() => { try { const u = new URL(s); return u.protocol === "https:" && !u.username && !u.password; } catch { return false; } })(), "Usa un indirizzo HTTPS valido.");
const schema = z.object({
  id: z.string().regex(/^[a-z0-9-]{1,80}$/), title: z.string().trim().min(1).max(100),
  category: z.string().trim().min(1).max(80), year: z.string().trim().min(1).max(40),
  description: z.string().trim().min(10).max(4000), tags: z.array(z.string().trim().min(1).max(40)).max(12),
  url: link, repository: link, visual: z.enum(["web", "game"]),
});
export async function GET() {
  const rows = await env.DB!.prepare("SELECT * FROM projects ORDER BY created_at DESC").all();
  return json({ projects: rows.results.map((r: Record<string, unknown>) => ({ ...r, tags: JSON.parse(String(r.tags)) })) });
}
export async function POST(request: Request) {
  if (!sameOrigin(request) || !await isOwner(request)) return json({ error: "Accedi con l’account del proprietario." }, 403);
  const raw = await smallBody(request, 14000); if (raw === null) return json({ error: "Il progetto supera la dimensione consentita." }, 413);
  let data; try { data = schema.safeParse(JSON.parse(raw)); } catch { return json({ error: "Dati non validi." }, 400); }
  if (!data.success) return json({ error: data.error.issues[0].message }, 400);
  const p = data.data;
  await env.DB!.prepare(`INSERT INTO projects (id, title, category, year, description, tags, url, repository, visual, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET title=excluded.title, category=excluded.category, year=excluded.year, description=excluded.description, tags=excluded.tags, url=excluded.url, repository=excluded.repository, visual=excluded.visual`).bind(p.id, p.title, p.category, p.year, p.description, JSON.stringify(p.tags), p.url, p.repository, p.visual, Date.now()).run();
  return json({ project: p });
}
export async function DELETE(request: Request) {
  if (!sameOrigin(request) || !await isOwner(request)) return json({ error: "Accesso riservato." }, 403);
  const id = new URL(request.url).searchParams.get("id");
  if (!id || !/^[a-z0-9-]{1,80}$/.test(id)) return json({ error: "Progetto non valido." }, 400);
  await env.DB!.prepare("DELETE FROM projects WHERE id = ?").bind(id).run(); return json({ ok: true });
}

