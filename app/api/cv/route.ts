import { contactBundle, contactSession, json, noStore } from "@/lib/security";
export async function GET(request: Request) {
  if (!await contactSession(request)) return json({ error: "Completa prima la verifica dei contatti." }, 403);
  const kind = new URL(request.url).searchParams.get("type") || "it";
  if (kind !== "it" && kind !== "en" && kind !== "hospitality") return json({ error: "Curriculum non disponibile." }, 400);
  const bundle = await contactBundle();
  const pdf = kind === "hospitality" ? bundle.hospitalityPdf : kind === "en" ? bundle.englishPdf : bundle.pdf;
  const filename = kind === "hospitality" ? "RobertoErcolino_Hospitality.pdf" : kind === "en" ? "Roberto_Ercolino_IT.pdf" : "Roberto_Ercolino_IT_Italiano.pdf";
  return new Response(Uint8Array.from(atob(pdf), c => c.charCodeAt(0)), { headers: {
    ...noStore, "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${filename}"`,
  } });
}
