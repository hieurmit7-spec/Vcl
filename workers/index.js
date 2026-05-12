export default {
  async fetch(request, env, ctx) {
    return new Response(JSON.stringify({ message: "Hello from Cloudflare Worker!" }), {
      headers: { "content-type": "application/json" },
    });
  },
};
