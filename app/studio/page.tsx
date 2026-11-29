import { headers } from "next/headers";
import { validAdmin } from "@/lib/admin";
import Studio from "./studio";
import Login from "./login";
export const dynamic = "force-dynamic";
export default async function StudioPage() {
 if (await validAdmin((await headers()).get("cookie"))) return <Studio/>;
 return <main className="studio-shell"><a href="/" className="text-button">← Torna al portfolio</a><h1>Il tuo spazio di lavoro.</h1><div className="studio-signin"><h2>Accesso riservato al proprietario</h2><p>Accedi per pubblicare e aggiornare i tuoi progetti.</p><Login/></div></main>;
}
