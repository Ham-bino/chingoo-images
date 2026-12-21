export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.searchParams.get("key") !== env.HUB_KEY)
      return new Response("Unauthorized", { status: 401 });
    const prompt = url.searchParams.get("prompt") || "golden basketball trophy, cartoon style";
    const r = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", { prompt, steps: 8 });
    const bytes = Uint8Array.from(atob(r.image), c => c.charCodeAt(0));
    return new Response(bytes, { headers: { "Content-Type": "image/jpeg" } });
  },
};
