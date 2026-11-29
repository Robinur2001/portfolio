import handler from "vinext/server/fetch-handler";
export default {
 async fetch(request: Request, env: Cloudflare.Env, ctx: ExecutionContext) {
  const original = await handler.fetch(request, env, ctx);
  const response = new Response(original.body, original);
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.headers.set("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");
  if (new URL(request.url).protocol === "https:") response.headers.set("Strict-Transport-Security", "max-age=31536000");
  if (/^\/(api\/|studio)/.test(new URL(request.url).pathname)) response.headers.set("Cache-Control", "private, no-store");
  return response;
 }
};
