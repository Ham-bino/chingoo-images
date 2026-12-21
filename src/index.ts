export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const secret = (env.HUB_KEY || "").trim();
    const key = (url.searchParams.get("key") || "").trim();
    if (!secret) return new Response("Worker can't see HUB_KEY", { status: 500 });
    if (!key) return new Response("No key in the link", { status: 401 });
    if (key !== secret) return new Response("Key doesn't match", { status: 401 });

    const prompt = url.searchParams.get("prompt") || "golden basketball trophy, cartoon style";
    const r = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", { prompt, steps: 8 });
    const bytes = Uint8Array.from(atob(r.image), c => c.charCodeAt(0));
    return new Response(bytes, { headers: { "Content-Type": "image/jpeg" } });
  },
};
