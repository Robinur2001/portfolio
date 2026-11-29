"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, LockKeyhole, Download, X, Mail, Phone, RefreshCw, Check, Code2, Globe2, Gamepad2, GraduationCap, BriefcaseBusiness, Users, Lightbulb, Target, Fingerprint, ExternalLink, GitBranch, ShieldCheck, Award, FileText } from "lucide-react";
import Book from "./book";
import { useLanguage, translateTree } from "./language";
import { initialProjects, type Project } from "@/lib/projects";
import { certificates, type Certificate } from "@/lib/certificates";

const skills = ["PHP", "JavaScript", "Python", "C", "C++", "C#", "HTML & CSS", "Laravel", "SQL", "Unity", "Claude Code", "OpenAI Codex", "Ollama · LLM locali"];
type CvKind = "it" | "en" | "hospitality";
export default function Portfolio() {
  const { t } = useLanguage();
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [filter, setFilter] = useState("Tutti");
  const [selected, setSelected] = useState<Project | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contacts, setContacts] = useState<{ email: string; phone: string } | null>(null);
  const [contactExpiry, setContactExpiry] = useState(0);
  const [challenge, setChallenge] = useState<{ id: string; image: string } | null>(null);
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [cvWanted, setCvWanted] = useState<CvKind | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const detailModal = useRef<HTMLDialogElement>(null);
  const certificateModal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    fetch("/api/projects").then(r => r.ok ? r.json() as Promise<{ projects: Project[] }> : Promise.reject()).then(d => {
      const map = new Map(initialProjects.map(p => [p.id, p]));
      for (const p of d.projects) map.set(p.id, { ...map.get(p.id), ...p });
      setProjects([...map.values()]);
    }).catch(() => {});
  }, []);
  useEffect(() => {
    if (!contactExpiry) return;
    const timeout = setTimeout(() => { setContacts(null); setContactExpiry(0); }, Math.max(0, contactExpiry - Date.now()));
    return () => clearTimeout(timeout);
  }, [contactExpiry]);
  useEffect(() => { if (contactOpen) modal.current?.showModal(); else modal.current?.close(); }, [contactOpen]);
  useEffect(() => { if (selected) detailModal.current?.showModal(); else detailModal.current?.close(); }, [selected]);
  useEffect(() => { if (selectedCertificate) certificateModal.current?.showModal(); else certificateModal.current?.close(); }, [selectedCertificate]);
  async function newChallenge() {
    setBusy(true); setAnswer("");
    try {
      const r = await fetch("/api/challenge", { method: "POST" }); const d = await r.json() as { id: string; image: string; error?: string };
      if (!r.ok) throw new Error(d.error || "Verifica non disponibile. Riprova più tardi.");
      setChallenge(d);
    } catch (e) { setChallenge(null); setMessage(e instanceof Error ? e.message : "Connessione non disponibile."); }
    finally { setBusy(false); }
  }
  async function openContacts(download: CvKind | null = null) {
    if (contacts) { if (download) window.location.assign(`/api/cv?type=${download}`); else setContactOpen(true); return; }
    setCvWanted(download); setMessage(""); setContactOpen(true);
    try {
      const r = await fetch("/api/contacts");
      if (r.ok) { setContacts(await r.json() as { email: string; phone: string }); setContactExpiry(Date.now() + 60000); if (download) window.location.assign(`/api/cv?type=${download}`); return; }
    } catch {}
    await newChallenge();
  }
  async function verify(e: FormEvent) {
    e.preventDefault(); if (!challenge) return;
    setBusy(true); setMessage("");
    try {
      const r = await fetch("/api/contacts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: challenge.id, answer: answer.trim() }) });
      const d = await r.json() as { email: string; phone: string; error?: string };
      if (!r.ok) { setMessage(d.error || "Verifica non riuscita."); await newChallenge(); return; }
      setContacts(d); setContactExpiry(Date.now() + 880000);
      if (cvWanted) window.location.assign(`/api/cv?type=${cvWanted}`);
    } catch { setMessage("Connessione interrotta. Riprova."); }
    finally { setBusy(false); }
  }
  const visible = projects.filter(p => filter === "Tutti" || p.category === filter);
  const categories = ["Tutti", ...new Set(projects.map(p => p.category))];
  return translateTree(<div className="portfolio-shell">
    <a className="skip-link" href="#agenda">Vai al contenuto</a>
    <Book labels={["Profilo", "Percorso", "Progetti", "Attestati"]}>
      <div className="page-content profile-page">
        <div className="page-heading"><span className="small-label">01 / PROFILO</span><span className="availability"><i/> Aperto a nuove opportunità</span></div>
        <div className="profile-hero">
          <div className="profile-name"><h1>Roberto<br/><em>Ercolino<span>.</span></em></h1></div>
          <figure className="portrait"><img src="/roberto.png" alt="Ritratto di Roberto Ercolino" width="184" height="206"/><figcaption>Ciao, sono Roberto.</figcaption></figure>
        </div>
        <div className="profile-details"><div className="profile-copy"><section className="bio"><h2><span className="section-index">01.1</span> Qualcosa su di me</h2>
                  <p>Con una solida preparazione in programmazione, approfondita attraverso il <strong>corso professionale presso A.I.V.</strong> e successivamente consolidata tramite il coding bootcamp di Aulab.</p>
                  <p>Sono una persona dinamica, solare e determinata, caratterizzata da affidabilità, intuizione e autonomia. Ho maturato esperienza in ambienti di lavoro strutturati, sviluppando ottime capacità organizzative, di gestione autonoma delle attività e di collaborazione in team.</p>
                  <p>Mi distinguo per pazienza, educazione e un approccio metodico alla risoluzione dei problemi. Sono fortemente motivato a crescere professionalmente e a contribuire allo sviluppo di soluzioni innovative, efficienti e ad alte prestazioni.</p>
                </section></div><aside className="profile-aside"><section className="languages"><h2><Globe2 size={16}/> Le mie lingue</h2><div className="language-grid"><div><strong>Italiano</strong><span>Madrelingua</span><i className="language-bar native"/></div><div><strong>Inglese <b>C1</b></strong><span>Livello avanzato</span><i className="language-bar english"/></div><div><strong>Tedesco <b>B1</b></strong><span>Livello intermedio</span><i className="language-bar german"/></div></div></section><section className="contact-card"><div className="contact-title"><LockKeyhole size={18}/><span>Le belle cose iniziano con una conversazione.</span></div>
                  {contacts ? <div className="revealed-contacts"><a href={`mailto:${contacts.email}`}><Mail size={15}/>{contacts.email}</a><a href={`tel:${contacts.phone.replace(/\s/g, "")}`}><Phone size={15}/>{contacts.phone}</a></div> : <><div className="masked-contacts" aria-hidden="true"><span><Mail size={14}/>••••••••@••••.•••</span><span><Phone size={14}/>+39 ••• ••• ••••</span></div><button onClick={() => openContacts()} className="text-button">Mostra i contatti <ArrowUpRight size={17}/></button><p className="privacy-hint">Una breve verifica prima di vederli.</p></>}
                </section><div className="curriculum-list" aria-label="Curriculum disponibili"><button className="download-cv" onClick={() => openContacts("it")}><Download size={17}/><span>IT curriculum <small>PDF · ITALIANO</small></span><ArrowUpRight size={18}/></button><button className="download-cv" onClick={() => openContacts("en")}><Download size={17}/><span>IT curriculum <small>PDF · ENGLISH</small></span><ArrowUpRight size={18}/></button><button className="download-cv" onClick={() => openContacts("hospitality")}><Download size={17}/><span>Hospitality curriculum <small>PDF · ENGLISH</small></span><ArrowUpRight size={18}/></button><a className="download-cv" href="https://github.com/Robinur2001" target="_blank" rel="noopener noreferrer"><GitBranch size={17}/><span>GitHub <small>CODICE DEI PROGETTI</small></span><ArrowUpRight size={18}/></a></div></aside></div>
      </div>
      <div className="page-content journey-page">
        <div className="page-heading"><span className="small-label">02 / PERCORSO</span><Code2 size={22}/></div>
        <div className="chapter-title"><h2>Esperienze che<br/><em>diventano competenze<span>.</span></em></h2></div>
        <div className="journey-grid"><section className="journey-section"><h2><BriefcaseBusiness size={18}/> Esperienza professionale</h2>
                  <article className="timeline-item"><div className="timeline-meta"><span>2024 — 2025</span><span>SVILUPPO WEB</span></div><h3>Team Briachi <ArrowUpRight size={15}/></h3><p>Sviluppo in gruppo di un sito per la compravendita di prodotti di diversa categoria. Framework Laravel, HTML, CSS, JavaScript e PHP, con un database gestito attraverso SQL.</p><div className="mini-tags"><span>Laravel</span><span>PHP</span><span>JavaScript</span><span>SQL</span></div></article>
                  <article className="timeline-item"><div className="timeline-meta"><span>2022 — 2023</span><span>GAME DEVELOPMENT</span></div><h3>Bites & Bytes gaming <ArrowUpRight size={15}/></h3><p>Sviluppo in gruppo di un gioco indie dungeon crawling, creato da zero con Unity e C#. Esplorazione di un dungeon generato proceduralmente.</p><div className="mini-tags"><span>Unity</span><span>C#</span></div></article>
                </section><section className="journey-section education"><h2><GraduationCap size={20}/> Istruzione e formazione</h2>
                  <article><span>2024 — 2025</span><div><h3>Hackademy Aulab</h3><p>Corso professionale web developing</p></div></article>
                  <article><span>2019 — 2023</span><div><h3>A.I.V. Roma</h3><p>Corso professionale in programmazione app</p></div></article>
                  <article><span>2005 — 2019</span><div><h3>I.P.E.O.A.</h3><p>Diploma nel servizio alberghiero</p></div></article>
                </section></div>
        <div className="skills-grid"><section className="journey-section"><h2><Fingerprint size={19}/> Come lavoro</h2><div className="soft-skills">
                  <div><Target/><h3>Resilienza</h3><p>Gestisco la pressione e rispetto le scadenze, anche anticipate.</p></div>
                  <div><Lightbulb/><h3>Adattabilità</h3><p>Imparo rapidamente nuovi strumenti, tecnologie e framework.</p></div>
                  <div><Users/><h3>Metodo e relazione</h3><p>Pazienza, analisi e collaborazione nel lavoro e nel debugging.</p></div>
                </div></section><section className="journey-section technical"><h2><Code2 size={19}/> La mia cassetta degli attrezzi</h2><div className="tech-tags">{skills.map(s => <span key={s}>{s}</span>)}</div><p>Supporto tecnico e troubleshooting, analisi dei problemi software e configurazione di ambienti applicativi. Sviluppo web mobile-ready, gestione delle attività e rispetto delle scadenze.</p></section></div>
      </div>
      <div className="page-content projects-page">
        <div className="page-heading"><span className="small-label">03 / PROGETTI</span><Code2 size={22}/></div>
        <div className="projects-heading"><div><h2>Idee che prendono<br/><em>forma<span>.</span></em></h2></div><p>Una raccolta di ciò che ho costruito,<br/>delle sfide affrontate e di quello<br/>che ho imparato lungo la strada.</p></div>
        <div className="project-filters" role="group" aria-label="Filtra i progetti">{categories.map(c => <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}>{c}{c === "Tutti" && <span>{projects.length.toString().padStart(2, "0")}</span>}</button>)}</div>
              <div className="project-grid">{visible.map((p, i) => <article className="project-card" key={p.id}>
                <button className={`project-preview ${p.visual}`} onClick={() => setSelected(p)} aria-label={`Scopri ${p.title}`}>
                  {p.images?.length ? <img className="project-shot" src={p.images[0].src} alt={p.images[0].alt} width="1440" height="900" loading="lazy"/> : p.visual === "web" ? <div className="mock-browser"><div className="mock-toolbar"><i/><i/><i/><span>{p.title.toUpperCase()}</span></div><div className="mock-web"><span>Ogni oggetto,<br/><em>una nuova storia.</em></span><div className="mock-product-row"><i/><i/><i/></div><b>ESPLORA LA COLLEZIONE <ArrowUpRight size={10}/></b></div></div> : <div className="dungeon-art"><div className="dungeon-grid"/><Gamepad2 size={55}/><span>{p.title}</span><b>ENTER THE DUNGEON</b><div className="dungeon-door"/></div>}
                  <span className="preview-note">{p.images?.length ? `${p.images.length} SCREENSHOT` : p.id === "team-briachi" || p.id === "bites-bytes" ? "ILLUSTRAZIONE DEL PROGETTO" : "ANTEPRIMA ILLUSTRATIVA"}</span><span className="preview-arrow"><ArrowUpRight size={21}/></span>
                </button>
                <div className="project-meta"><span>{(i + 1).toString().padStart(2, "0")} / {p.category}</span><span>{p.year}</span></div><button className="project-name" onClick={() => setSelected(p)}><h3>{p.title}</h3><ArrowUpRight size={22}/></button><p>{p.description}</p><div className="tech-tags">{p.tags.map(s => <span key={s}>{s}</span>)}</div>
              </article>)}</div>
              <div className="project-outro"><span>IL PROGETTO PIÙ INTERESSANTE<br/><b>potrebbe essere il prossimo.</b></span><button className="primary-button" onClick={() => openContacts()}>Lavoriamo insieme <ArrowUpRight size={19}/></button></div>
              
      </div>
      <div className="page-content certificates-page">
        <div className="page-heading"><span className="small-label">04 / ATTESTATI</span><Award size={22}/></div>
        <div className="projects-heading certificates-heading"><div><h2>Il percorso,<br/><em>nero su bianco<span>.</span></em></h2></div><p>Gli attestati di partecipazione<br/>ai corsi e ai workshop<br/>del mio percorso formativo.</p></div>
        <div className="certificates-caption"><span>{String(certificates.length).padStart(2, "0")} DOCUMENTI</span></div>
        <div className="certificate-grid">{certificates.map(c => <article className="certificate-card" key={c.id}>
          <button className="certificate-preview" onClick={() => setSelectedCertificate(c)} aria-label={`Visualizza attestato: ${c.title} — ${c.level}`}><img src={c.preview} alt={`Attestato di partecipazione di Roberto Ercolino: ${c.title}, ${c.level}`} width="1170" height="827" loading="lazy"/><span className="preview-arrow"><ArrowUpRight size={20}/></span></button>
          <div className="certificate-meta"><span>{c.level}</span><Award size={15}/></div>
          <h3>{c.title}</h3><p className="certificate-period">{c.period}</p><p className="certificate-description">{c.description}</p><div className="tech-tags">{c.topics.map(t => <span key={t}>{t}</span>)}</div>
          <div className="certificate-actions"><button className="text-button" onClick={() => setSelectedCertificate(c)}>Visualizza <ArrowUpRight size={15}/></button><a className="text-button" href={c.pdf} download><Download size={15}/> Scarica PDF</a></div>
        </article>)}</div>
      </div>
    </Book>
    <dialog ref={modal} onCancel={() => setContactOpen(false)} onClick={e => { if (e.target === modal.current) setContactOpen(false); }} className="contact-dialog">
      <button className="close-dialog" aria-label="Chiudi" onClick={() => setContactOpen(false)}><X size={21}/></button>
      <span className="dialog-icon">{contacts ? <Check/> : <ShieldCheck/>}</span><span className="role-label">DUE PAROLE, IN SICUREZZA</span><h2>{contacts ? "Piacere di sentirti." : "Prima di conoscerci."}</h2>
      {contacts ? <><p>Ecco i miei contatti. Raccontami la tua idea o la tua opportunità.</p><div className="modal-contacts"><a href={`mailto:${contacts.email}`}><Mail/>{contacts.email}<ArrowUpRight/></a><a href={`tel:${contacts.phone.replace(/\s/g, "")}`}><Phone/>{contacts.phone}<ArrowUpRight/></a></div><div className="modal-curricula"><a className="primary-button" href="/api/cv?type=it"><Download size={17}/> IT curriculum</a><a className="outline-button" href="/api/cv?type=en"><Download size={17}/> IT curriculum · English</a><a className="outline-button" href="/api/cv?type=hospitality"><Download size={17}/> Hospitality curriculum</a></div><p className="privacy-hint">I contatti resteranno disponibili per questa breve sessione.</p></> : <><p>I miei contatti sono protetti dai bot. Riporta i sei caratteri che vedi per visualizzarli e scaricare i curriculum.</p><form onSubmit={verify}><div className="captcha-image">{challenge ? <img src={challenge.image} width="260" height="76" alt="Codice di verifica visivo di sei caratteri"/> : <span>{busy ? "Preparo la verifica…" : "Verifica non disponibile"}</span>}<button type="button" onClick={() => { setMessage(""); newChallenge(); }} disabled={busy} aria-label="Genera un altro codice"><RefreshCw size={18}/></button></div><label htmlFor="captcha-answer">Codice di verifica</label><input id="captcha-answer" value={answer} onChange={e => setAnswer(e.target.value)} maxLength={6} autoComplete="off" autoCapitalize="characters" spellCheck={false} required placeholder="Sei caratteri"/><p role="status" className="form-message">{message}</p><button className="primary-button" disabled={busy || !challenge || answer.trim().length !== 6} type="submit">{busy ? "Verifico…" : cvWanted ? "Verifica e scarica il curriculum" : "Mostra i miei contatti"}<ArrowUpRight size={18}/></button></form><p className="privacy-hint"><LockKeyhole size={12}/> Verifica sul server · nessun servizio di tracciamento</p></>}
    </dialog>
    <dialog ref={detailModal} onCancel={() => setSelected(null)} className="project-dialog" onClick={e => { if (e.target === detailModal.current) setSelected(null); }}><button className="close-dialog" aria-label="Chiudi progetto" onClick={() => setSelected(null)}><X size={21}/></button>{selected && <><span className="role-label">{selected.category} / {selected.year}</span><h2>{selected.title}</h2>{selected.images?.length ? <div className="project-gallery">{selected.images.map(im => <a key={im.src} href={im.src} target="_blank" rel="noopener noreferrer"><img src={im.src} alt={im.alt} loading="lazy"/></a>)}</div> : null}<p>{selected.description}</p><div className="tech-tags">{selected.tags.map(t => <span key={t}>{t}</span>)}</div><div className="project-links">{selected.url && <a href={selected.url} target="_blank" rel="noopener noreferrer" className="primary-button">Visita il progetto<ExternalLink size={17}/></a>}{selected.repository && <a href={selected.repository} target="_blank" rel="noopener noreferrer" className="outline-button"><GitBranch size={17}/> Codice sorgente</a>}</div>{!selected.url && !selected.repository && !selected.images?.length && <p className="privacy-hint">Progetto dal mio percorso formativo. Link e materiali saranno aggiunti quando disponibili.</p>}</>}</dialog>
    <dialog ref={certificateModal} onCancel={() => setSelectedCertificate(null)} className="certificate-dialog" aria-labelledby="certificate-dialog-title" onClick={e => { if (e.target === certificateModal.current) setSelectedCertificate(null); }}><button className="close-dialog" aria-label="Chiudi attestato" onClick={() => setSelectedCertificate(null)}><X size={21}/></button>{selectedCertificate && <><span className="role-label">{selectedCertificate.issuer}</span><h2 id="certificate-dialog-title">{selectedCertificate.title}</h2><p>{selectedCertificate.level} · {selectedCertificate.period}</p><img className="certificate-full-preview" src={selectedCertificate.preview} alt={`Attestato completo: ${selectedCertificate.title}, ${selectedCertificate.level}`}/><div className="certificate-dialog-actions"><a className="primary-button" href={selectedCertificate.pdf} download><Download size={17}/> Scarica PDF</a><a className="outline-button" href={selectedCertificate.pdf} target="_blank" rel="noopener noreferrer"><FileText size={17}/> Apri PDF originale</a></div></>}</dialog>
  </div>, t);
}

