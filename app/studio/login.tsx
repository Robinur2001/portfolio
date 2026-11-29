"use client";
import { useState, type FormEvent } from "react";
export default function Login() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const password = new FormData(event.currentTarget).get("password");
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const data = await response.json() as { error?: string };
      if (!response.ok) throw new Error(data.error || "Accesso non riuscito.");
      window.location.replace("/studio");
    } catch (e) { setError(e instanceof Error ? e.message : "Connessione non disponibile."); setBusy(false); }
  }
  return <form onSubmit={login}><label htmlFor="admin-password">Password personale</label><input id="admin-password" name="password" type="password" autoComplete="current-password" required maxLength={200}/><p role="alert" className="form-message">{error}</p><button disabled={busy} className="primary-button">{busy ? "Accesso…" : "Accedi"}</button></form>;
}
