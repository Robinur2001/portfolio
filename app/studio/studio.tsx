"use client";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Plus, Save } from "lucide-react";
import { initialProjects, type Project } from "@/lib/projects";
const blank = (): Project => ({ id: crypto.randomUUID(), title: "", category: "Sviluppo web", year: String(new Date().getFullYear()), description: "", tags: [], url: "", repository: "", visual: "web" });
export default function Studio() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [form, setForm] = useState<Project>(initialProjects[0]);
  const [tags, setTags] = useState(form.tags.join(", "));
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function refresh() {
    const r = await fetch("/api/projects");
    if (!r.ok) throw new Error("Non riesco a caricare i progetti. Riprova.");
    const d = await r.json() as { projects: Project[] }, map = new Map(initialProjects.map(p => [p.id, p]));
    for (const p of d.projects) map.set(p.id, p);
    setProjects([...map.values()]);
  }
  useEffect(() => { refresh().catch(e => setStatus(e.message)); }, []);
  function edit(p: Project) { setForm(p); setTags(p.tags.join(", ")); setStatus(""); }
  async function save(e: FormEvent) {
    e.preventDefault(); setBusy(true); setStatus("");
    try {
      const r = await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, tags: tags.split(",").map(s => s.trim()).filter(Boolean) }) });
      const d = await r.json() as { error?: string }; if (!r.ok) throw new Error(d.error || "Salvataggio non riuscito.");
      await refresh(); setStatus("Progetto pubblicato. È già visibile nel portfolio.");
    } catch (e) { setStatus(e instanceof Error ? e.message : "Connessione non disponibile."); }
    finally { setBusy(false); }
  }
  async function remove() {
    const isOriginal = initialProjects.some(p => p.id === form.id);
    if (!window.confirm(isOriginal ? "Ripristinare la descrizione originale di questo progetto dal curriculum?" : "Eliminare questo progetto dal portfolio?")) return;
    setBusy(true); setStatus("");
    try { const r = await fetch(`/api/projects?id=${encodeURIComponent(form.id)}`, { method: "DELETE" }); const d = await r.json() as { error?: string }; if (!r.ok) throw new Error(d.error); await refresh(); edit(initialProjects[0]); setStatus(isOriginal ? "Progetto ripristinato." : "Progetto eliminato."); }
    catch(e) { setStatus(e instanceof Error ? e.message : "Eliminazione non riuscita."); }
    finally { setBusy(false); }
  }
  const set = (key: keyof Project, value: string) => setForm(f => ({ ...f, [key]: value }));
  return <main className="studio-shell"><header className="studio-header"><a href="/" className="text-button">← Il mio portfolio</a><button className="text-button" onClick={async () => { const response = await fetch("/api/admin/logout", {method:"POST"}); if (response.ok) window.location.replace("/studio"); }}>Esci</button></header><span className="role-label">LO STUDIO / SOLO TU PUOI MODIFICARE</span><h1>Un nuovo progetto,<br/><em>un’altra pagina.</em></h1><p className="studio-intro">Aggiungi i tuoi lavori, racconta cosa hai realizzato e inserisci i link al sito o al codice. Le modifiche vengono salvate online e sono visibili da tutti i dispositivi.</p><div className="studio-layout"><aside className="studio-list" aria-label="Scegli un progetto"><button onClick={() => edit(blank())}><Plus size={15}/> Nuovo progetto</button>{projects.map(p => <button key={p.id} onClick={() => edit(p)} aria-pressed={form.id === p.id}>{p.title}</button>)}</aside><form className="studio-form" onSubmit={save}><label>Titolo<input required maxLength={100} value={form.title} onChange={e => set("title", e.target.value)} placeholder="Il nome del tuo progetto"/></label><div className="studio-row"><label>Categoria<input required maxLength={80} value={form.category} onChange={e => set("category", e.target.value)} list="categories"/><datalist id="categories"><option>Sviluppo web</option><option>Game development</option></datalist></label><label>Anno o periodo<input required maxLength={40} value={form.year} onChange={e => set("year", e.target.value)}/></label></div><label>Descrizione<textarea required minLength={10} maxLength={4000} value={form.description} onChange={e => set("description", e.target.value)} placeholder="Il contesto, il tuo contributo e quello che hai imparato."/></label><label>Tecnologie, separate da virgole<input maxLength={480} value={tags} onChange={e => setTags(e.target.value)} placeholder="Laravel, PHP, JavaScript"/></label><label>Link al progetto (facoltativo, HTTPS)<input type="url" maxLength={500} value={form.url} onChange={e => set("url", e.target.value)} placeholder="https://…" pattern="https://.*"/></label><label>Link al codice (facoltativo, HTTPS)<input type="url" maxLength={500} value={form.repository} onChange={e => set("repository", e.target.value)} placeholder="https://github.com/…" pattern="https://.*"/></label><label>Illustrazione della scheda<select value={form.visual} onChange={e => set("visual", e.target.value)}><option value="web">Sviluppo web</option><option value="game">Videogioco</option></select></label><p className="privacy-hint">Le schede usano illustrazioni decorative, non schermate reali del progetto.</p><div className="studio-actions"><button className="primary-button" disabled={busy} type="submit"><Save size={16}/>{busy ? "Salvo…" : "Pubblica progetto"}</button><a className="outline-button" href="/" target="_blank" rel="noopener">Apri portfolio <ArrowUpRight size={16}/></a>{projects.some(p => p.id === form.id) && <button className="text-button" type="button" onClick={remove} disabled={busy}>{initialProjects.some(p => p.id === form.id) ? "Ripristina dal CV" : "Elimina"}</button>}</div><p role="status" className="studio-message">{status}</p></form></div></main>;
}

