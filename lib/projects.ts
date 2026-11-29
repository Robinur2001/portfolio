export type Project = {
  id: string; title: string; category: string; year: string; description: string;
  tags: string[]; url: string; repository: string; visual: "web" | "game";
  images?: { src: string; alt: string }[];
};
export const initialProjects: Project[] = [
  { id: "locai", title: "LocAI", category: "App desktop", year: "2026",
    description: "App desktop per Windows che traduce i videogiochi con un modello AI locale (Gemma 3 tramite Ollama): nessuna API esterna e nessun dato che esce dal PC. Riconosce Unity, RPG Maker MV/MZ e GameCreator, estrae i testi, protegge placeholder e codici dell'engine, ricontrolla ogni traduzione e mantiene una memoria delle frasi. Backend Python/FastAPI con interfaccia web in una finestra WebView2, distribuita come eseguibile.",
    tags: ["Python", "FastAPI", "LLM locale", "WebView2", "JavaScript"], url: "", repository: "https://github.com/Robinur2001/locai", visual: "web",
    images: [
      { src: "/progetti/locai-2.webp", alt: "LocAI: traduttore rapido che traduce una frase di gioco in italiano mantenendo intatti i placeholder" },
      { src: "/progetti/locai-1.webp", alt: "LocAI: schermata principale per scegliere la cartella del gioco e le lingue" },
    ] },
  { id: "scheda-socio", title: "Scheda Socio", category: "App desktop", year: "2026",
    description: "Gestionale per un circolo nautico che calcola le quote annuali dei soci: superficie della barca, posto barca, servizi pontili a scaglioni, sconti e riduzioni. Esporta e stampa la scheda in PDF, archivia le schede per anno e riepiloga quanto è stato versato e quanto resta da versare. App desktop multipiattaforma con salvataggio locale, più una versione PWA che funziona offline su telefono e tablet.",
    tags: ["JavaScript", "HTML/CSS", "Neutralinojs", "PWA", "Offline-first"], url: "", repository: "https://github.com/Robinur2001/scheda-socio", visual: "web",
    images: [
      { src: "/progetti/scheda-socio-1.webp", alt: "Scheda Socio: scheda compilata con calcolo automatico della quota annuale" },
      { src: "/progetti/scheda-socio-2.webp", alt: "Scheda Socio: versione per telefono" },
    ] },
  { id: "zombie-caffe", title: "Zombie Caffè", category: "Game development", year: "2026",
    description: "Gioco gestionale isometrico in cui si dirige un ristorante tra clienti e zombie: si assegnano i camerieri, si cucina ai fornelli, si servono i tavoli e si arreda il locale su griglia con negozio, livelli ed esperienza. Sviluppato in Unity e C# con comandi da mouse e touch, zoom e spostamento della visuale, salvataggi e build per Windows.",
    tags: ["Unity", "C#", "Isometrico 2D", "Touch"], url: "", repository: "", visual: "game",
    images: [
      { src: "/progetti/zombie-caffe-1.webp", alt: "Zombie Caffè: il ristorante isometrico durante il servizio" },
      { src: "/progetti/zombie-caffe-2.webp", alt: "Zombie Caffè: uno zombie si affaccia alla finestra del locale" },
      { src: "/progetti/zombie-caffe-3.webp", alt: "Zombie Caffè: menu principale del gioco" },
    ] },
  { id: "team-briachi", title: "Team Briachi", category: "Sviluppo web", year: "2024 — 2025",
    description: "Sviluppo in gruppo di un sito per la compravendita di prodotti di diversa categoria. Il progetto è stato realizzato con Laravel, HTML, CSS, JavaScript e PHP, con un database gestito attraverso SQL.",
    tags: ["Laravel", "PHP", "JavaScript", "SQL"], url: "", repository: "", visual: "web" },
  { id: "bites-bytes", title: "Bites & Bytes", category: "Game development", year: "2022 — 2023",
    description: "Sviluppo in gruppo di un videogioco indie dungeon crawling. Con Unity abbiamo creato un gioco da zero, in cui il giocatore può avventurarsi in un dungeon generato proceduralmente. Linguaggio C# e motore grafico Unity.",
    tags: ["Unity", "C#", "Generazione procedurale"], url: "", repository: "", visual: "game" },
];
