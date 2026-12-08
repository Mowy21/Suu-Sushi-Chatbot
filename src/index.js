export default {
  async fetch(request, env, ctx) {
    return new Response(
      JSON.stringify({
        ok: true,
        service: "suu-sushi-chatbot",
        message: "Worker activo"
      }),
      {
        headers: { "content-type": "application/json; charset=UTF-8" }
      }
    );
  }
};
