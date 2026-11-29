export type Certificate = {
  id: string;
  title: string;
  level: string;
  issuer: string;
  period: string;
  description: string;
  topics: string[];
  preview: string;
  pdf: string;
};

export const certificates: Certificate[] = [
  {
    id: "aulab-hackademy-2025", title: "Full Stack Web Developer", level: "Certificato di completamento", issuer: "Aulab", period: "10 febbraio 2025 · 400 ore",
    description: "Certificato di completamento del corso Hackademy di 400 ore: HTML, CSS, JavaScript, PHP, Laravel e metodologie Agili.",
    topics: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "Metodologie Agili"], preview: "/attestati/aulab-hackademy-2025.webp", pdf: "/attestati/aulab-hackademy-2025.pdf",
  },
  {
    id: "aiv-soft-skills-2024",
    title: "Soft Skills e competenze professionali",
    level: "Workshop",
    issuer: "Accademia Italiana Videogiochi",
    period: "15–16 giugno 2024 · 12 ore",
    description: "Workshop online dedicato alle soft skills e alle competenze professionali per prepararsi alla carriera videoludica. Attestato di partecipazione rilasciato il 17 giugno 2024.",
    topics: ["Soft skills", "Competenze professionali", "Carriera videoludica"],
    preview: "/attestati/aiv-soft-skills-2024.webp",
    pdf: "/attestati/aiv-soft-skills-2024.pdf",
  },
  {
    id: "aiv-advanced-third-year",
    title: "Video Game Programming",
    level: "Advanced · Terzo anno",
    issuer: "Accademia Italiana Videogiochi",
    period: "2023–2024",
    description: "Attestato di partecipazione al terzo anno del corso avanzato di programmazione videoludica. Il programma comprende circuiti logici, sistemi operativi, Assembly, C, C++, rasterizzazione, ray tracing, programmazione GPU e API di basso livello di Unreal Engine.",
    topics: ["C / C++", "Assembly", "DirectX 12", "OpenGL", "Vulkan", "Unreal Engine"],
    preview: "/attestati/aiv-advanced-third-year.webp",
    pdf: "/attestati/aiv-advanced-third-year.pdf",
  },
  {
    id: "aiv-intermediate-second-year",
    title: "Video Game Programming",
    level: "Intermediate · Secondo anno",
    issuer: "Accademia Italiana Videogiochi",
    period: "10 ottobre 2022 – 28 giugno 2023",
    description: "Attestato di partecipazione al secondo anno del corso di programmazione videoludica. Il programma comprende Unity, Unreal Engine, fondamenti di Python, programmazione audio e Git.",
    topics: ["Unity", "Unreal Engine", "Python", "Audio programming", "Git"],
    preview: "/attestati/aiv-intermediate-second-year.webp",
    pdf: "/attestati/aiv-intermediate-second-year.pdf",
  },
  {
    id: "aiv-beginner-first-year",
    title: "Video Game Programming",
    level: "Beginner · Primo anno",
    issuer: "Accademia Italiana Videogiochi",
    period: "18 ottobre 2021 – 24 giugno 2022",
    description: "Attestato di partecipazione al primo anno del corso di programmazione videoludica. Fondamenti di C#, programmazione a oggetti, algebra lineare e trigonometria, Game Maker, rendering 2D, intelligenza artificiale e pathfinding.",
    topics: ["C#", "OOP", "Game Maker", "Rendering 2D", "AI", "Pathfinding"],
    preview: "/attestati/aiv-beginner-first-year.webp",
    pdf: "/attestati/aiv-beginner-first-year.pdf",
  },
];
