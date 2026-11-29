# Portfolio — Roberto Ercolino

Il mio portfolio personale: **https://portfolio.roberto-ercolino.workers.dev/**

![Profilo](docs/portfolio-1.webp)
![Progetti](docs/portfolio-2.webp)

## Cosa contiene

- Un "libro" in quattro pagine: profilo, percorso, progetti con screenshot e galleria, attestati in PDF.
- Italiano e inglese, modalità notturna, layout per telefono.
- **Contatti protetti dai bot:** email, telefono e curriculum sono cifrati (AES-GCM) e il server li mostra solo dopo un CAPTCHA, con una sessione breve e un limite di tentativi.
- **Area riservata `/studio`:** editor dei progetti protetto da password (hash sul server), sessione a scadenza, controllo dell'origine delle richieste.

## Tecnologie

TypeScript · React 19 · Next.js su Vite (vinext) · Cloudflare Workers · Cloudflare D1 (SQLite) con Drizzle ORM · Tailwind CSS · Zod

## Struttura

```
app/            pagine, componenti e API (projects, contacts, cv, challenge, admin)
lib/            sicurezza, CAPTCHA, dati dei progetti e degli attestati
db/, drizzle/   schema e migrazioni D1
public/         immagini dei progetti e attestati
worker/         entry del Worker Cloudflare
```

## Avvio in locale

Serve Node.js 22.13 o successivo.

```
npm ci
npm run dev
```

I segreti (`CONTACT_DATA_KEY`, `ADMIN_PASSWORD_HASH`, `OWNER_EMAIL`) vanno in `.dev.vars` e il file cifrato dei contatti in `lib/contact-data.enc.json`: nessuno dei due è nel repository.
