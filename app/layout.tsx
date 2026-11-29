import type { Metadata } from "next";
import "./book.css";

export const metadata: Metadata = {
  title: "Roberto Ercolino — Sviluppatore & Portfolio",
  description: "Il percorso, le competenze e i progetti di Roberto Ercolino. Sviluppo web full stack, Laravel, JavaScript e Unity.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className="antialiased">{children}</body>
    </html>
  );
}
