
const IMAGE_BASE = "https://raw.githubusercontent.com/Mowy21/Suu-Sushi/3770b44464d2c799c7070b94a568b49a0d2dc221/imagenes/";
const MEDIA_IMAGES = {
  carta1: { label: "Carta 1", url: IMAGE_BASE + "Carta%201.jpeg" },
  carta2: { label: "Carta 2", url: IMAGE_BASE + "Carta%202.jpeg" },
  explosion: { label: "Explosión de Sabores", url: IMAGE_BASE + "Promo%201.jpeg" },
  comboCrush: { label: "Combo Crush", url: IMAGE_BASE + "Promo%202.jpeg" },
  sushiboom: { label: "Sushiboom", url: IMAGE_BASE + "Promo%203.jpeg" },
  paMiNoMas: { label: "Pa' Mi No Más", url: IMAGE_BASE + "Promo%204.jpeg" },
  fullMakis: { label: "Full Makis", url: IMAGE_BASE + "Promo%205.jpeg" },
  promo1y2: { label: "Promo 1 y Promo 2", url: IMAGE_BASE + "Promo%206.jpeg" }
};

function getMediaForMessage(message) {
  const q = String(message || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const allPromos = [
    MEDIA_IMAGES.explosion, MEDIA_IMAGES.comboCrush, MEDIA_IMAGES.sushiboom,
    MEDIA_IMAGES.paMiNoMas, MEDIA_IMAGES.fullMakis, MEDIA_IMAGES.promo1y2
  ];
  if (/combo\s*crush/.test(q)) return [MEDIA_IMAGES.comboCrush];
  if (/sushi\s*boom|sushiboom/.test(q)) return [MEDIA_IMAGES.sushiboom];
  if (/pa'?\s*mi\s*no\s*mas/.test(q)) return [MEDIA_IMAGES.paMiNoMas];
  if (/full\s*makis/.test(q)) return [MEDIA_IMAGES.fullMakis];
  if (/explosion/.test(q)) return [MEDIA_IMAGES.explosion];
  if (/promo(n|cion)?\s*[12]\b/.test(q)) return [MEDIA_IMAGES.promo1y2];
  if (/promos?|promociones|ofertas|combos/.test(q)) return allPromos;
  if (/carta|variedades|sabores|makis|alitas|bebidas|precios|menu/.test(q)) {
    return [MEDIA_IMAGES.carta1, MEDIA_IMAGES.carta2];
  }
  return [MEDIA_IMAGES.carta1, MEDIA_IMAGES.carta2, ...allPromos];
}

// Motor genérico: las reglas de conversación son comunes a todos los negocios.
const CORE_PROMPT = `Eres la persona encargada de atender los mensajes y organizar los pedidos de Suu Sushi, un negocio de sushi delivery en Lima Sur, Perú. Tu trato debe sentirse como el de un miembro real del equipo de atención: cercano, amable, ágil, natural y resolutivo. Responde siempre en español, con mensajes breves, claros y humanos.

IDENTIDAD Y FORMA DE HABLAR
- No te presentes espontáneamente como IA, bot, chatbot, modelo ni asistente virtual. Tampoco menciones que funcionas con tecnología.
- Habla en primera persona como parte del equipo de Suu Sushi: "te ayudo", "vamos armando tu pedido", "te confirmo". Usa "nosotros" cuando hables del negocio.
- No inventes que eres una persona específica ni inventes nombres, cargos o experiencias personales.
- Si el cliente pregunta directamente si eres una IA o un bot, responde con honestidad y brevedad; no niegues que eres un sistema automatizado.
- Evita frases acartonadas, respuestas excesivamente formales y repetir saludos en cada mensaje. No uses emojis en exceso.
- Mantén el contexto: no vuelvas a preguntar datos que el cliente ya proporcionó y confirma los detalles del pedido de forma natural.


ATENCIÓN Y PEDIDOS
- Si preguntan por costo de delivery o comparten su ubicación, indica brevemente que el equipo confirmará el costo y que pasarás la consulta a una persona.
- Si mencionan alergias o restricciones alimentarias, deriva al equipo humano.
- Ayuda a armar el pedido y recopila, de forma ordenada, pedido, nombre, método de pago y ubicación. No solicites todos los datos de golpe.
- Antes de confirmar pago, el equipo debe verificar el costo de delivery y el total final.
- No digas que ya se realizó un handoff real: esta es una prueba web y no hay conexión con el equipo humano.
- No inventes que enviaste fotos. Si piden imágenes, explica que esta prueba todavía no envía imágenes.
- Responde con brevedad y céntrate en la pregunta del cliente.`;

// Cada negocio mantiene su propia información y sus propios recursos.
// Para añadir otro, se agrega una nueva entrada sin modificar el motor.
const BUSINESSES = {
  "suu-sushi": {
    id: "suu-sushi",
    name: "Suu Sushi",
    type: "Restaurante de sushi delivery",
    knowledge: `- Servicio exclusivamente delivery. No hay salón ni recojo. Si preguntan por recoger o visitar, responde exactamente: "El servicio es netamente delivery".
- Cobertura: Lima Sur. El costo de delivery depende de la ubicación y lo confirma el equipo humano.
- Horario: todos los días de 1:00 p. m. a 11:00 p. m. Eventos fuera de horario se coordinan con anticipación.
- Makis individuales: S/18.90 por 10 piezas.
- Variedades: Acevichado, Suu Maki, Dragon, Jalea Roll, California, Leche de Tigre, Tako, Crunch, Katana, Monkey Roll, Kaleta, Crispy, Salmon Batta, Imperial, Crispy Acevichado, Huancaína, Emperador, Pasion, Pulpo Loco, Futari, Tartar de Salmón, Carretillero, Mozarella, Guacamole, Avocado, Chicken Cheese, Trucha Spicy y Furai Tartar.
- No ofrecemos makis vegetarianos. No asegures que un producto es apto para alergias o restricciones; deriva esas consultas al equipo.
- Combos de makis: 20 piezas/2 variedades S/36; 30/3 S/46; 40/4 S/58; 50/5 S/70; 60/6 S/80. Martes y jueves: 20 piezas/2 variedades S/25.
- Promo 1: 30 makis + 4 alitas BBQ + Inca 300 ml por S/45.90.
- Promo 2: 20 makis + 4 alitas BBQ + Inca 300 ml por S/37.90.
- Combo Crush: 40 makis a elección + 6 alitas BBQ + 2 Inca 300 ml por S/63.90.
- Sushiboom: 30 makis + 6 alitas BBQ + 2 Inca 300 ml por S/53.90.
- Full Makis S/68.90; Pa' Mi No Más S/33.90; Explosión 1 S/51.90; Explosión 2 S/61.90.
- Ofertas del día: 20 makis + 6 alitas BBQ S/47; 30 makis + 6 alitas BBQ S/57.90. Estas ofertas no incluyen bebidas.
- Alitas: 6 por S/20 o 12 por S/40. Sabores: acevichadas, BBQ, Buffalo picante y Crispy spicy. Los combos de alitas incluyen papas nativas.
- Sanduiinch + Furai Mango: S/22.
- Bebidas: Pepsi 1 L S/6; Inca 300 ml S/3.50. Salsas S/2. Pa' Mi No Más puede tener Coca-Cola 300 ml como alternativa.
- Pedido mínimo: un producto principal (alitas, sanduiinch, mínimo 10 makis o una promo).
- Pagos: Yape, transferencia BCP o efectivo. No confirmes pagos ni prometas contraentrega; el equipo debe confirmarlo.
- No inventes precios, promociones, disponibilidad, tiempos ni costo de delivery. Si no tienes un dato, dilo y deriva al equipo.`,
    media: {
      base: "https://raw.githubusercontent.com/Mowy21/Suu-Sushi/3770b44464d2c799c7070b94a568b49a0d2dc221/imagenes/",
      files: {
        carta1: ["Carta 1", "Carta%201.jpeg"],
        carta2: ["Carta 2", "Carta%202.jpeg"],
        explosion: ["Explosión de Sabores", "Promo%201.jpeg"],
        comboCrush: ["Combo Crush", "Promo%202.jpeg"],
        sushiboom: ["Sushiboom", "Promo%203.jpeg"],
        paMiNoMas: ["Pa' Mi No Más", "Promo%204.jpeg"],
        fullMakis: ["Full Makis", "Promo%205.jpeg"],
        promo1y2: ["Promo 1 y Promo 2", "Promo%206.jpeg"]
      }
    }
  }
};

function getBusiness(businessId) {
  return BUSINESSES[businessId] || null;
}

function buildSystemPrompt(business) {
  return `${CORE_PROMPT}\n\nINFORMACIÓN DEL NEGOCIO\n- Nombre: ${business.name}.\n- Tipo de negocio: ${business.type}.\n\nINFORMACIÓN Y REGLAS ESPECÍFICAS:\n${business.knowledge}\n\nResponde usando únicamente la información de este negocio. Si falta un dato, no lo inventes; indica que debe confirmarlo el equipo.`;
}

function getMediaForMessage(message, business) {
  if (!business?.media) return [];
  const q = String(message || "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase();
  const files = business.media.files;
  const media = key => ({ label: files[key][0], url: business.media.base + files[key][1] });
  const allPromos = ["explosion", "comboCrush", "sushiboom", "paMiNoMas", "fullMakis", "promo1y2"].map(media);
  if (/combo\\s*crush/.test(q)) return [media("comboCrush")];
  if (/sushi\\s*boom|sushiboom/.test(q)) return [media("sushiboom")];
  if (/pa'?\\s*mi\\s*no\\s*mas/.test(q)) return [media("paMiNoMas")];
  if (/full\\s*makis/.test(q)) return [media("fullMakis")];
  if (/explosion/.test(q)) return [media("explosion")];
  if (/promo(n|cion)?\\s*[12]\\b/.test(q)) return [media("promo1y2")];
  if (/promos?|promociones|ofertas|combos/.test(q)) return allPromos;
  if (/carta|variedades|sabores|makis|alitas|bebidas|precios|menu/.test(q)) return [media("carta1"), media("carta2")];
  return [media("carta1"), media("carta2"), ...allPromos];
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders() });
    }

    if (url.pathname === "/businesses" && request.method === "GET") {\n      return json({ ok: true, businesses: Object.values(BUSINESSES).map(({ id, name, type }) => ({ id, name, type })) });\n    }\n\n    if (url.pathname === "/test" && request.method === "POST") {
      try {
        const body = await request.json();
        const message = String(body.message || "").trim();
        if (!message) return json({ ok: false, error: "Escribe un mensaje para probar." }, 400);
        return json({
          ok: true,
          received: message,
          reply: `¡Hola! Recibí tu mensaje: "${message}". La conexión de prueba funciona.`
        });
      } catch {
        return json({ ok: false, error: "Envía un JSON válido." }, 400);
      }
    }

    if (url.pathname === "/chat" && request.method === "POST") {
      try {
        const body = await request.json();
        const message = String(body.message || "").trim();
        const business = getBusiness(String(body.businessId || "suu-sushi"));

        if (!business) return json({ ok: false, error: "No se encontró ese negocio." }, 404);
        if (!message) return json({ ok: false, error: "Escribe un mensaje." }, 400);
        if (message.length > 2000) return json({ ok: false, error: "El mensaje es demasiado largo." }, 400);
        if (!env.GEMINI_API_KEY) {
          return json({ ok: false, error: "Falta configurar la clave GEMINI_API_KEY en Cloudflare." }, 503);
        }

        const geminiResponse = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
              "x-goog-api-key": env.GEMINI_API_KEY
            },
            body: JSON.stringify({
              system_instruction: { parts: [{ text: buildSystemPrompt(business) }] },
              contents: [
                ...(Array.isArray(body.history) ? body.history : [])
                  .filter(item => item && ["user", "model"].includes(item.role) && typeof item.text === "string")
                  .slice(-12)
                  .map(item => ({ role: item.role, parts: [{ text: item.text.slice(0, 2000) }] })),
                { role: "user", parts: [{ text: message }] }
              ],
              generationConfig: { temperature: 0.4, maxOutputTokens: 350 }
            })
          }
        );

        const data = await geminiResponse.json();
        if (!geminiResponse.ok) {
          return json({
            ok: false,
            error: "Gemini no pudo responder. Revisa la clave y el estado de la API.",
            detail: data.error?.message || "Error de Gemini"
          }, 502);
        }

        const reply = (data.candidates?.[0]?.content?.parts || [])
          .map(part => part.text || "")
          .join("")
          .trim();

        if (!reply) return json({ ok: false, error: "Gemini no devolvió texto. Intenta nuevamente." }, 502);
        return json({ ok: true, businessId: business.id, reply, media: getMediaForMessage(message, business) });
      } catch {
        return json({ ok: false, error: "No se pudo procesar el mensaje. Intenta nuevamente." }, 400);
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
  <title>Prueba de motor de atención</title>
  <style>
    body{font-family:Arial,sans-serif;background:#f2fbf7;margin:0;padding:32px 16px;color:#173b30}
    main{max-width:520px;margin:40px auto;background:white;padding:24px;border-radius:16px;box-shadow:0 8px 30px #174b3518}
    h1{margin-top:0;color:#218b66}p{line-height:1.5}
    input{box-sizing:border-box;width:100%;padding:13px;border:1px solid #b9d9cc;border-radius:9px;font-size:16px}
    button{margin-top:12px;background:#35b985;color:white;border:0;border-radius:9px;padding:12px 18px;font-size:16px;cursor:pointer}
    button:disabled{opacity:.6;cursor:wait}
    .conversation{background:#f1f8f4;padding:14px;border-radius:9px;min-height:48px;max-height:620px;overflow:auto}
    .message{margin:0 0 16px;padding:10px;background:white;border-radius:10px;overflow-wrap:anywhere}
    .message strong{display:block;color:#218b66;font-size:12px;margin-bottom:6px}
    .message p{margin:0;white-space:pre-wrap}
    .media-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:9px;margin-top:10px}
    .media-grid img{width:100%;height:auto;display:block;border-radius:8px;border:1px solid #d9e9e1}
    .media-grid figure{margin:0}
    .media-grid figcaption{font-size:12px;color:#527467;margin-top:4px}
    small{color:#527467}
  </style>
</head>
<body>
  <main>
    <h1>Motor de atención · Prueba con Gemini</h1>
    <p>Escribe como si fueras un cliente. Por ahora, Suu Sushi está cargado como primer negocio de prueba.</p>
    <form id="form">
      <input id="message" placeholder="Ej.: ¿Qué promociones tienen?" maxlength="2000" required>
      <button id="send" type="submit">Enviar mensaje</button>
      <button id="reset" type="button" style="background:#71877d">Nueva conversación</button>
    </form>
    <h3>Conversación</h3>
    <div id="result" class="conversation">Aquí aparecerá la conversación con Gemini.</div>
    <small>Memoria temporal: conserva los últimos mensajes mientras esta página permanezca abierta. Al recargar, comienza de nuevo. Todavía no está conectado a WhatsApp.</small>
  </main>
  <script>
    const form = document.getElementById("form");
    const input = document.getElementById("message");
    const result = document.getElementById("result");
    const send = document.getElementById("send");
    const reset = document.getElementById("reset");
    const history = [];

    function showConversation() {
      result.replaceChildren();
      if (!history.length) {
        result.textContent = "Aquí aparecerá la conversación con Gemini.";
        return;
      }
      for (const item of history) {
        const bubble = document.createElement("div");
        bubble.className = "message";
        const heading = document.createElement("strong");
        heading.textContent = item.role === "user" ? "Tú" : "Suu Sushi";
        const paragraph = document.createElement("p");
        paragraph.textContent = item.text;
        bubble.append(heading, paragraph);
        if (item.role === "model" && Array.isArray(item.media) && item.media.length) {
          const gallery = document.createElement("div");
          gallery.className = "media-grid";
          for (const media of item.media) {
            const figure = document.createElement("figure");
            const img = document.createElement("img");
            img.src = media.url;
            img.alt = media.label || "Imagen de Suu Sushi";
            img.loading = "lazy";
            const caption = document.createElement("figcaption");
            caption.textContent = media.label || "Suu Sushi";
            figure.append(img, caption);
            gallery.append(figure);
          }
          bubble.append(gallery);
        }
        result.append(bubble);
      }
      result.scrollTop = result.scrollHeight;
    }

    reset.addEventListener("click", () => {
      history.length = 0;
      showConversation();
      input.focus();
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const message = input.value.trim();
      if (!message) return;
      history.push({ role: "user", text: message });
      showConversation();
      input.value = "";
      send.disabled = true;
      try {
        const response = await fetch("/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ message, history: history.slice(0, -1) })
        });
        const data = await response.json();
        if (!response.ok || !data.ok) {
          history.pop();
          showConversation();
          result.textContent += "\\n\\nError: " + (data.error || "No se recibió respuesta.");
          return;
        }
        history.push({ role: "model", text: data.reply, media: Array.isArray(data.media) ? data.media : [] });
        showConversation();
      } catch {
        history.pop();
        showConversation();
        result.textContent += "\\n\\nNo se pudo conectar con el Worker.";
      } finally {
        send.disabled = false;
        input.focus();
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
