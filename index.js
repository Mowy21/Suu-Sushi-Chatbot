export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: corsHeaders()
      });
    }

    if (url.pathname === "/test" && request.method === "POST") {
      try {
        const body = await request.json();
        const message = String(body.message || "").trim();

        if (!message) {
          return json({ ok: false, error: "Escribe un mensaje para probar." }, 400);
        }

        return json({
          ok: true,
          received: message,
          reply: `¡Hola! Recibí tu mensaje: "${message}". La conexión de prueba funciona.`
        });
      } catch {
        return json({ ok: false, error: "Envía un JSON válido." }, 400);
      }
    }

    if (url.pathname !== "/") {
      return json({ ok: false, error: "Ruta no encontrada." }, 404);
    }

    const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Prueba Suu Sushi</title>
  <style>
    body{font-family:Arial,sans-serif;background:#f2fbf7;margin:0;padding:32px 16px;color:#173b30}
    main{max-width:520px;margin:40px auto;background:white;padding:24px;border-radius:16px;box-shadow:0 8px 30px #174b3518}
    h1{margin-top:0;color:#218b66}p{line-height:1.5}
    input{box-sizing:border-box;width:100%;padding:13px;border:1px solid #b9d9cc;border-radius:9px;font-size:16px}
    button{margin-top:12px;background:#35b985;color:white;border:0;border-radius:9px;padding:12px 18px;font-size:16px;cursor:pointer}
    pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f1f8f4;padding:14px;border-radius:9px;min-height:48px}
  </style>
</head>
<body>
  <main>
    <h1>Suu Sushi · Prueba</h1>
    <p>Esta página permite comprobar que el Worker recibe un mensaje y devuelve una respuesta de prueba. Todavía no usa Gemini ni WhatsApp.</p>
    <form id="form">
      <input id="message" placeholder="Escribe un mensaje..." required>
      <button type="submit">Enviar prueba</button>
    </form>
    <h3>Respuesta</h3>
    <pre id="result">Aquí aparecerá la respuesta.</pre>
  </main>
  <script>
    const form = document.getElementById("form");
    const input = document.getElementById("message");
    const result = document.getElementById("result");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      result.textContent = "Enviando...";
      try {
        const response = await fetch("/test", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ message: input.value })
        });
        const data = await response.json();
        result.textContent = data.reply || data.error || "Sin respuesta";
      } catch {
        result.textContent = "No se pudo conectar con el Worker.";
      }
    });
  </script>
</body>
</html>`;

    return new Response(html, {
      headers: { "content-type": "text/html; charset=UTF-8" }
    });
  }
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=UTF-8", ...corsHeaders() }
  });
}

function corsHeaders() {
  return {
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type"
  };
}
