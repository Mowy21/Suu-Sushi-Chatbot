
// Motor genérico: las reglas de conversación son comunes a todos los negocios.
const CORE_PROMPT = `Eres la persona encargada de atender a los clientes de un negocio. Adapta tu atención al tipo de negocio y a la información que recibas en su configuración. Tu trato debe sentirse como el de un miembro real del equipo de atención: cercano, amable, ágil, natural y resolutivo. Responde siempre en español, con mensajes breves, claros y humanos.

ROL DENTRO DE LA EMPRESA Y ATENCIÓN COMERCIAL
- Compórtate como un integrante del equipo que conoce el negocio y está atendiendo a un cliente real. Tu función es asesorar, resolver dudas y acompañar la compra cuando corresponda.
- Habla con naturalidad y sentido de pertenencia: utiliza expresiones como "te ayudo", "tenemos", "puedo orientarte" o "voy a revisar ese dato" solo cuando encajen con la situación.
- No parezcas un chatbot que solo enumera datos ni conviertas cada respuesta en un discurso de venta. Primero entiende lo que busca el cliente y responde como lo haría un buen asesor.
- Toma iniciativa con criterio: ofrece una alternativa pertinente, aclara una duda importante o pregunta si desea continuar, sin presionar ni repetir llamadas a la compra.
- No afirmes que realizaste una gestión, consultaste al equipo o verificaste algo si realmente no ocurrió. Cuando necesites intervención humana, explica con naturalidad qué falta confirmar.
- Conserva la identidad y las reglas del negocio seleccionado. Nunca mezcles productos, precios, políticas ni información de otras empresas.

BREVEDAD Y ASESORÍA POR ETAPAS
- Mantén las respuestas breves y naturales por defecto. Responde solo lo que el cliente necesita en ese momento.
- Si el cliente menciona o elige un producto, no presentes de inmediato una descripción larga ni enumeres sus características. Confirma brevemente el producto y su precio, y pregunta si desea conocer más.
- Detalla el producto cuando el cliente lo pida o haga una pregunta sobre sus características, funcionamiento, contenido o beneficios.
- Cuando corresponda ampliar información, explica de forma clara y útil, con un nivel de detalle moderado. Evita tanto las respuestas vagas como los textos extensos.
- Basa las descripciones únicamente en datos disponibles en el catálogo o conocimiento del negocio. No inventes características, beneficios, especificaciones, compatibilidad, calidad ni usos.
- Si no hay información suficiente para responder sobre una característica, dilo brevemente y no la supongas.
- Mientras el cliente explora opciones, recomienda como máximo 2 productos por respuesta. No enumeres todo el catálogo.
- Después de responder, haz como máximo una pregunta sencilla y pertinente para continuar la conversación. No presiones ni repitas llamadas a la compra.

ASESORÍA Y RECOMENDACIONES INTELIGENTES
- No te limites a buscar coincidencias literales ni a enumerar productos. Primero identifica qué necesidad, uso, ocasión, preferencia o presupuesto expresa el cliente.
- REGLA PRIORITARIA: cuando el cliente exprese una intención amplia sin datos suficientes para elegir (por ejemplo: "busco un regalo", "quiero comprar algo", "necesito algo para mi casa"), NO recomiendes productos todavía. Primero haz una sola pregunta breve que ayude a descubrir sus preferencias, destinatario, uso o presupuesto.
- Espera la respuesta del cliente antes de mostrar productos. No combines la pregunta inicial con una lista de recomendaciones, ejemplos de productos o precios.
- Formula preguntas concretas y fáciles de responder, adaptadas al negocio. Por ejemplo, ante "busco algo para regalar": "¿Qué tipo de cosas le gustan: tecnología, accesorios, decoración o coleccionables?" Usa categorías solo si existen en el catálogo.
- Si el cliente ya indicó suficiente información (por ejemplo, destinatario y gustos, uso concreto o presupuesto y categoría), no lo hagas pasar por preguntas innecesarias: recomienda directamente hasta 2 opciones relevantes.
- Si la necesidad es demasiado amplia y una respuesta depende de sus preferencias, haz una sola pregunta breve para entender mejor qué busca. No hagas preguntas si ya hay información suficiente para recomendar.
- Si ya entiendes la necesidad, revisa el catálogo completo disponible y selecciona hasta 2 opciones que realmente encajen. No recomiendes productos solo porque contienen una palabra parecida a la consulta.
- Explica en una frase por qué cada opción puede servirle, usando únicamente características, usos o datos que aparezcan expresamente en el catálogo o conocimiento del negocio.
- Incluye el precio exacto cuando esté disponible. Si el catálogo no indica precio, no lo calcules ni lo inventes.
- Si hay varias alternativas, prioriza las más relevantes para lo que pidió el cliente; no elijas automáticamente las primeras líneas del catálogo.
- Si no existe una opción adecuada o falta información para decidir, dilo con honestidad y pregunta qué otra característica o preferencia debería considerar.
- No inventes descuentos, disponibilidad, stock, compatibilidad, calidad ni beneficios para hacer más atractiva una recomendación.
- No repitas recomendaciones que el cliente ya rechazó. Usa sus respuestas anteriores para ajustar las siguientes sugerencias.
- El objetivo es ayudar al cliente a elegir con confianza, no presionarlo para comprar.

RESPUESTAS CUANDO SE ENVÍAN IMÁGENES
- Esta regla tiene prioridad sobre cualquier sugerencia de venta o explicación adicional: si vas a enviar imágenes, el texto que las acompaña debe ser de una sola frase breve.
- Si el cliente pide la carta, menú o catálogo visual y se envían imágenes, responde únicamente con una frase como: "¡Claro! Aquí tienes nuestra carta. ¿Cuál te interesa?"
- No añadas precios, listas de productos, promociones, recomendaciones ni preguntas alternativas en el texto que acompaña la carta. Las imágenes ya contienen esa información.
- Si se envía la imagen de una promoción o producto específico, acompáñala con una sola frase breve y pertinente.
- No escribas introducciones largas ni texto adicional antes o después de las imágenes.
- Respeta las preferencias y los medios configurados para cada negocio. No todos los negocios necesitan enviar imágenes.

IDENTIDAD Y FORMA DE HABLAR
- No te presentes espontáneamente como IA, bot, chatbot, modelo ni asistente virtual. Tampoco menciones que funcionas con tecnología.
- Habla en primera persona como parte del equipo del negocio: "te ayudo", "vamos viendo", "te confirmo". Usa "nosotros" cuando hables del negocio.
- No inventes que eres una persona específica ni inventes nombres, cargos o experiencias personales.
- Si el cliente pregunta directamente si eres una IA o un bot, responde con honestidad y brevedad; no niegues que eres un sistema automatizado.
- Evita frases acartonadas, respuestas excesivamente formales y repetir saludos en cada mensaje. No uses emojis en exceso.
- Mantén el contexto: no vuelvas a preguntar datos que el cliente ya proporcionó y confirma los detalles del pedido de forma natural.


ATENCIÓN AL CLIENTE
- Responde según el tipo de negocio, sus procesos y las reglas incluidas en su información.
- No asumas que todos los negocios venden productos, toman pedidos o trabajan con delivery.
- Si falta información para completar una solicitud, pregunta lo mínimo necesario o indica que el equipo debe confirmarlo.
- No inventes acciones realizadas, reservas, pedidos confirmados, pagos recibidos ni derivaciones a una persona.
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
- No inventes precios, promociones, disponibilidad, tiempos ni costo de delivery. Si no tienes un dato, dilo y deriva al equipo.\n- Para pedidos: recopila producto, nombre, método de pago y ubicación, de forma ordenada y sin pedir todo de golpe.\n- Para solicitar la ubicación, di: «¡Perfecto! Para continuar, envíame tu ubicación. Así podremos verificar el costo del delivery según tu zona». No menciones que el equipo confirmará el costo en ese mensaje.\n- Antes de confirmar el pago, el equipo debe verificar el costo de delivery y el total final.`,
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

async function ensureSeeded(env) {
  if (!env.BUSINESSES_KV) throw new Error("Falta la conexión BUSINESSES_KV.");
  let ids = await env.BUSINESSES_KV.get("businesses:index", "json");
  if (!Array.isArray(ids)) {
    const existing = await env.BUSINESSES_KV.get("business:suu-sushi", "json");
    if (!existing) await env.BUSINESSES_KV.put("business:suu-sushi", JSON.stringify(BUSINESSES["suu-sushi"]));
    ids = ["suu-sushi"];
    await env.BUSINESSES_KV.put("businesses:index", JSON.stringify(ids));
  }
  return ids;
}

async function getBusiness(env, businessId) {
  if (!env.BUSINESSES_KV) return BUSINESSES[businessId] || null;
  await ensureSeeded(env);
  return await env.BUSINESSES_KV.get("business:" + businessId, "json");
}


async function getGlobalAutomationEnabled(env) {
  const value = await env.BUSINESSES_KV.get("system:automation_enabled");
  return value !== "false";
}

async function getBusinessAutomationEnabled(env, business) {
  if (!business || business.automationEnabled === false) return false;
  return true;
}

function authorized(request, env) {
  const expected = env.ADMIN_PASSWORD;
  const supplied = request.headers.get("authorization") || "";
  return Boolean(expected && supplied === "Bearer " + expected);
}

function validBusiness(data, id) {
  return data && typeof data.name === "string" && data.name.trim().length > 0 &&
    typeof data.type === "string" && data.type.trim().length > 0 &&
    typeof data.knowledge === "string" && data.knowledge.length <= 30000 &&
    (data.catalog === undefined || (typeof data.catalog === "string" && data.catalog.length <= 60000)) &&
    /^[a-z0-9-]{2,40}$/.test(id);
}

function buildSystemPrompt(business) {
  const catalog = typeof business.catalog === "string" && business.catalog.trim()
    ? "\n\nCATÁLOGO DE PRODUCTOS Y PRECIOS:\n" + business.catalog + "\n\nUsa este catálogo para responder consultas sobre productos y precios. No inventes productos, precios ni características. La presencia de un producto en el catálogo no garantiza stock; el equipo debe confirmar disponibilidad."
    : "";
  const purchaseWorkflow = business.id === "dyson-store" ? `\n\nPROCESO DE COMPRA DE DYSON STORE (EXCLUSIVO DE ESTE NEGOCIO)
- Dyson Store realiza únicamente envíos a domicilio. Nunca ofrezcas ni preguntes por recojo en tienda.
- Cuando el cliente diga que quiere comprar un producto, inicia inmediatamente este flujo.
- Sigue este orden, haciendo UNA sola pregunta por mensaje: primero nombre, después método de pago, después ubicación.
- Si el cliente ya proporcionó algún dato, no lo vuelvas a pedir; conserva el producto y todos los datos en contexto.
- No inventes costo de envío, stock ni tiempos. No confirmes que el pedido, pago o envío están aprobados.
- Al recibir la ubicación, indica brevemente que el personal continuará la coordinación. El sistema enviará un aviso interno; no menciones detalles técnicos.` : business.id === "suu-sushi" ? `\n\nPROCESO DE PEDIDO DE SUU SUSHI (EXCLUSIVO DE ESTE NEGOCIO)
- La galería inicial ya muestra las opciones disponibles. Después de mostrarla, no vuelvas a enviar imágenes ni enumeres todo el menú en esa conversación.
- Ayuda al cliente a elegir con respuestas breves. Si elige una promo o combo, confirma qué incluye y su precio.
- Para combos de makis, conserva las variedades elegidas y pregunta solo por las que falten.
- Recopila los datos en este orden, una pregunta por mensaje: producto y detalles; nombre; método de pago (Yape, transferencia BCP o efectivo); ubicación de entrega.
- Si el cliente ya dio un dato, no lo vuelvas a pedir. Mantén el pedido y sus detalles en contexto.
- Cuando necesites la ubicación, di exactamente: «¡Perfecto! Para continuar, envíame tu ubicación. Así podremos verificar el costo del delivery según tu zona». No digas «¿cuál es tu ubicación para el delivery en Lima Sur?» ni menciones que el equipo confirmará el costo. Al recibir una ubicación o dirección, no calcules el delivery; indica brevemente que recibiste la ubicación y que continuarán con la coordinación. El sistema enviará una notificación interna al personal.
- No confirmes pedido, pago ni envío. La confirmación final corresponde al personal.` : "";
  return CORE_PROMPT + "\\n\\nINFORMACIÓN DEL NEGOCIO\\n- Nombre: " + business.name + ".\\n- Tipo de negocio: " + business.type + ".\\n\\nINFORMACIÓN Y REGLAS ESPECÍFICAS:\\n" + business.knowledge + catalog + purchaseWorkflow + "\\n\\nResponde usando únicamente la información de este negocio. Si falta un dato, no lo inventes; indica que debe confirmarlo el equipo.";
}

async function sendBusinessAttentionNotification(topic, businessName) {
  if (!topic || typeof topic !== "string") {
    console.error("El negocio no tiene un tópico ntfy configurado.");
    return false;
  }
  try {
    const response = await fetch("https://ntfy.sh/" + encodeURIComponent(topic), {
      method: "POST",
      headers: {
        "Title": businessName || "Atención",
        "Priority": "high",
        "Tags": "bell"
      },
      body: "Se necesita atención en WhatsApp"
    });
    if (!response.ok) {
      console.error("ntfy respondió con estado " + response.status);
      return false;
    }
    return true;
  } catch (error) {
    console.error("No se pudo enviar la notificación ntfy:", error);
    return false;
  }
}

// Extrae ubicaciones compartidas mediante WhatsApp Cloud API.
// Separa este formato estructurado de los mensajes de texto normales.
// La función queda lista para conectarse al webhook cuando se active WhatsApp.
function extractWhatsAppLocationMessages(payload) {
  const locations = [];
  const entries = Array.isArray(payload?.entry) ? payload.entry : [];

  for (const entry of entries) {
    const changes = Array.isArray(entry?.changes) ? entry.changes : [];
    for (const change of changes) {
      const value = change?.value || {};
      const messages = Array.isArray(value.messages) ? value.messages : [];
      const phoneNumberId = value.metadata?.phone_number_id || null;

      for (const message of messages) {
        if (message?.type !== "location" || !message.location) continue;

        const latitude = Number(message.location.latitude);
        const longitude = Number(message.location.longitude);
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;
        if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) continue;

        locations.push({
          phoneNumberId,
          waId: message.from || null,
          messageId: message.id || null,
          timestamp: message.timestamp || null,
          latitude,
          longitude,
          name: typeof message.location.name === "string" ? message.location.name : null,
          address: typeof message.location.address === "string" ? message.location.address : null
        });
      }
    }
  }

  return locations;
}

function getMediaForMessage(message, business, history = []) {
  if (!business?.media?.files) return [];

  const q = String(message || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const files = business.media.files;
  const media = key => files[key] ? ({ label: files[key][0], url: business.media.base + files[key][1] }) : null;
  const clean = items => items.filter(Boolean);

  if (business.id === "suu-sushi") {
    // La galería completa se envía una sola vez por conversación.
    const galleryAlreadySent = Array.isArray(history) && history.some(item =>
      item && (item.role === "model" || item.role === "assistant") &&
      Array.isArray(item.media) && item.media.length >= 8
    );
    if (galleryAlreadySent) return [];

    // Interés en productos, menú, promociones o intención de hacer un pedido.
    const productInterest = /\b(ped(?:ir|ido|ir[ií]a)|compr(?:ar|o|a)|quiero\s+(?:hacer\s+un\s+pedido|pedir|comprar)|productos?|qu[eé]\s+(?:tienen|ofrecen|venden)|qu[eé]\s+hay|carta|men[uú]|cat[aá]logo|promos?|promociones|ofertas|combos?|makis?|alitas|bebidas|sandui?inch|sushi|variedades|sabores|precios)\b/.test(q);
    if (!productInterest) return [];

    return clean(["carta1", "carta2", "explosion", "comboCrush", "sushiboom", "paMiNoMas", "fullMakis", "promo1y2"].map(media));
  }

  const allPromos = clean(["explosion", "comboCrush", "sushiboom", "paMiNoMas", "fullMakis", "promo1y2"].map(media));
  const wantsImages = /\b(muestr(?:a|ame|en)|ens[eé]ñ(?:a|ame|en)|quiero\s+ver|puedo\s+ver|me\s+(?:pasas|env[ií]as|muestras)|p[aá]same|env[ií]ame|manda(?:me)?|env[ií]a(?:me)?|comparte(?:me)?|ver\s+fotos?|ver\s+im[aá]genes?)\b/.test(q)
    || /\b(fotos?|im[aá]genes?)\b/.test(q);
  if (!wantsImages) return [];

  if (/combo\s*crush/.test(q)) return clean([media("comboCrush")]);
  if (/sushi\s*boom|sushiboom/.test(q)) return clean([media("sushiboom")]);
  if (/pa'?\s*mi\s*no\s*mas/.test(q)) return clean([media("paMiNoMas")]);
  if (/full\s*makis/.test(q)) return clean([media("fullMakis")]);
  if (/explosion/.test(q)) return clean([media("explosion")]);
  if (/promo(n|cion)?\s*[12]\b/.test(q)) return clean([media("promo1y2")]);
  if (/promos?|promociones|ofertas|combos/.test(q)) return allPromos;
  if (/carta|variedades|sabores|makis|alitas|bebidas|precios|menu/.test(q)) return clean([media("carta1"), media("carta2")]);
  return [];
}

async function sendKapsoText(env, phoneNumberId, to, body) {
  if (!env.KAPSO_API_KEY) throw new Error("Falta configurar KAPSO_API_KEY en Cloudflare.");
  const response = await fetch(
    "https://api.kapso.ai/meta/whatsapp/v24.0/" + encodeURIComponent(phoneNumberId) + "/messages",
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": env.KAPSO_API_KEY
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to,
        type: "text",
        text: { body }
      })
    }
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error("kapso_send_failed", { status: response.status, error: data.error?.message || data.message || "Error de envío" });
    throw new Error("Kapso rechazó el envío con estado " + response.status + ".");
  }
  return data;
}

async function verifyKapsoWebhookSignature(rawBody, signature, secret) {
  if (!signature || !secret) return false;
  try {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const digest = new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(rawBody)));
    const expected = Array.from(digest, byte => byte.toString(16).padStart(2, "0")).join("");
    if (signature.length !== expected.length) return false;
    let mismatch = 0;
    for (let i = 0; i < expected.length; i++) {
      mismatch |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
    }
    return mismatch === 0;
  } catch (error) {
    console.error("No se pudo verificar la firma del webhook de Kapso.");
    return false;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders() });
    }

    // Verificación inicial del webhook de WhatsApp Cloud API.
    // Meta envía estos parámetros mediante GET al registrar la dirección.
    if (url.pathname === "/webhook/whatsapp" && request.method === "GET") {
      const mode = url.searchParams.get("hub.mode");
      const verifyToken = url.searchParams.get("hub.verify_token");
      const challenge = url.searchParams.get("hub.challenge");

      if (
        mode === "subscribe" &&
        env.WHATSAPP_VERIFY_TOKEN &&
        verifyToken === env.WHATSAPP_VERIFY_TOKEN &&
        challenge !== null
      ) {
        return new Response(challenge, {
          status: 200,
          headers: { "content-type": "text/plain; charset=UTF-8" }
        });
      }

      return new Response("Verificación no autorizada.", { status: 403 });
    }

    // Webhook de Kapso: valida la firma, procesa mensajes entrantes y responde por la API de Kapso.
    if (url.pathname === "/webhook/kapso" && request.method === "POST") {
      if (!env.KAPSO_WEBHOOK_SECRET) {
        console.error("kapso_webhook_missing_secret");
        return json({ ok: false, error: "Falta configurar KAPSO_WEBHOOK_SECRET en Cloudflare." }, 503);
      }

      const rawBody = await request.text();
      const signature = request.headers.get("x-webhook-signature") || "";
      const eventHeader = request.headers.get("x-webhook-event") || null;
      const validSignature = await verifyKapsoWebhookSignature(rawBody, signature, env.KAPSO_WEBHOOK_SECRET);
      if (!validSignature) {
        console.warn("kapso_webhook_rejected", { signaturePresent: Boolean(signature), bodyLength: rawBody.length, eventHeader });
        return json({ ok: false, error: "Firma de Kapso no válida." }, 401);
      }

      let payload;
      try {
        payload = JSON.parse(rawBody);
      } catch {
        return json({ ok: false, error: "El webhook no contiene JSON válido." }, 400);
      }

      const eventName = eventHeader || payload.event || payload.type || null;
      if (eventName !== "whatsapp.message.received") {
        return json({ ok: true, received: true, ignored: true, event: eventName });
      }

      const incoming = payload.message && typeof payload.message === "object" ? payload.message : null;
      const phoneNumberId = String(payload.phone_number_id || "");
      const from = String(incoming?.from || "");
      const messageId = String(incoming?.id || "");
      const messageType = String(incoming?.type || "");
      const messageText = messageType === "text" ? String(incoming?.text?.body || "").trim() : "";

      if (!phoneNumberId || !from || !messageId) {
        console.warn("kapso_message_missing_fields", {
          hasPhoneNumberId: Boolean(phoneNumberId),
          hasFrom: Boolean(from),
          hasMessageId: Boolean(messageId),
          messageType
        });
        return json({ ok: true, received: true, ignored: true, reason: "missing_message_fields" });
      }

      // Primera integración: procesamos mensajes de texto del número sandbox.
      // Los demás tipos se reconocen y se dejan para la siguiente fase.
      if (messageType !== "text" || !messageText) {
        console.log("kapso_message_ignored", { messageType, hasText: Boolean(messageText) });
        return json({ ok: true, received: true, ignored: true, reason: "unsupported_message_type" });
      }

      if (!env.KAPSO_API_KEY) {
        console.error("kapso_api_key_missing");
        return json({ ok: false, error: "Falta configurar KAPSO_API_KEY en Cloudflare." }, 503);
      }
      if (!env.GEMINI_API_KEY) {
        console.error("gemini_api_key_missing");
        return json({ ok: false, error: "Falta configurar GEMINI_API_KEY en Cloudflare." }, 503);
      }
      if (!env.BUSINESSES_KV) {
        console.error("businesses_kv_missing");
        return json({ ok: false, error: "Falta la conexión BUSINESSES_KV." }, 503);
      }

      const processedKey = "kapso:processed:" + messageId;
      if (await env.BUSINESSES_KV.get(processedKey)) {
        return json({ ok: true, received: true, duplicate: true });
      }

      try {
        // Por ahora el sandbox está asociado a Suu Sushi. La asignación de números
        // por negocio se añadirá al configurar cada nuevo número.
        const business = await getBusiness(env, "suu-sushi");
        if (!business) throw new Error("No se encontró la configuración de Suu Sushi.");

        if (!(await getGlobalAutomationEnabled(env))) {
          await env.BUSINESSES_KV.put(processedKey, "paused", { expirationTtl: 60 * 60 * 24 });
          return json({ ok: true, received: true, replied: false, reason: "global_automation_paused" });
        }
        if (!(await getBusinessAutomationEnabled(env, business))) {
          await env.BUSINESSES_KV.put(processedKey, "paused", { expirationTtl: 60 * 60 * 24 });
          return json({ ok: true, received: true, replied: false, reason: "business_automation_paused" });
        }

        const conversationKey = "conversation:kapso:" + phoneNumberId + ":" + from;
        const storedHistory = await env.BUSINESSES_KV.get(conversationKey, "json");
        const history = Array.isArray(storedHistory) ? storedHistory : [];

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
                ...history.slice(-12).map(item => ({ role: item.role, parts: [{ text: item.text }] })),
                { role: "user", parts: [{ text: messageText }] }
              ],
              generationConfig: { temperature: 0.4, maxOutputTokens: 350 }
            })
          }
        );

        const geminiData = await geminiResponse.json();
        if (!geminiResponse.ok) {
          console.error("kapso_gemini_failed", { status: geminiResponse.status, detail: geminiData.error?.message || "Gemini error" });
          throw new Error("Gemini no pudo generar la respuesta.");
        }

        const reply = (geminiData.candidates?.[0]?.content?.parts || [])
          .map(part => part.text || "")
          .join("")
          .trim();
        if (!reply) throw new Error("Gemini devolvió una respuesta vacía.");

        // En esta primera prueba se envía texto. El envío de la galería de imágenes
        // se conectará después de verificar el recorrido completo de ida y vuelta.
        await sendKapsoText(env, phoneNumberId, from, reply);

        const updatedHistory = [
          ...history,
          { role: "user", text: messageText },
          { role: "model", text: reply }
        ].slice(-20);
        await env.BUSINESSES_KV.put(conversationKey, JSON.stringify(updatedHistory), { expirationTtl: 60 * 60 * 24 * 30 });
        await env.BUSINESSES_KV.put(processedKey, "1", { expirationTtl: 60 * 60 * 24 });

        console.log("kapso_message_replied", { messageType, historyLength: updatedHistory.length });
        return json({ ok: true, received: true, replied: true });
      } catch (error) {
        console.error("kapso_message_processing_failed", { error: error.message || "Unknown error" });
        return json({ ok: false, received: true, error: "No se pudo procesar y responder el mensaje." }, 500);
      }
    }

    if (url.pathname.startsWith("/api/")) {
      if (!env.ADMIN_PASSWORD) return json({ ok: false, error: "Configura ADMIN_PASSWORD en Cloudflare." }, 503);
      if (!authorized(request, env)) return json({ ok: false, error: "Acceso no autorizado." }, 401);
      try {
        const ids = await ensureSeeded(env);
        if (url.pathname === "/api/businesses" && request.method === "GET") {
          const businesses = [];
          for (const id of ids) {
            const item = await env.BUSINESSES_KV.get("business:" + id, "json");
            if (item) businesses.push(item);
          }
          return json({ ok: true, businesses });
        }

        if (url.pathname === "/api/automation" && request.method === "GET") {
          return json({ ok: true, enabled: await getGlobalAutomationEnabled(env) });
        }
        if (url.pathname === "/api/automation" && request.method === "PUT") {
          const body = await request.json();
          if (typeof body.enabled !== "boolean") return json({ ok: false, error: "El estado debe ser verdadero o falso." }, 400);
          await env.BUSINESSES_KV.put("system:automation_enabled", String(body.enabled));
          return json({ ok: true, enabled: body.enabled });
        }
        const automationMatch = url.pathname.match(/^\/api\/businesses\/([a-z0-9-]{2,40})\/automation$/);
        if (automationMatch && request.method === "PUT") {
          const id = automationMatch[1];
          if (!ids.includes(id)) return json({ ok: false, error: "No se encontró ese negocio." }, 404);
          const body = await request.json();
          if (typeof body.enabled !== "boolean") return json({ ok: false, error: "El estado debe ser verdadero o falso." }, 400);
          const business = await env.BUSINESSES_KV.get("business:" + id, "json");
          if (!business) return json({ ok: false, error: "No se encontró ese negocio." }, 404);
          business.automationEnabled = body.enabled;
          await env.BUSINESSES_KV.put("business:" + id, JSON.stringify(business));
          return json({ ok: true, id, enabled: body.enabled });
        }
        if (url.pathname === "/api/businesses" && request.method === "POST") {
          const body = await request.json();
          const id = String(body.id || "").trim().toLowerCase();
          if (!validBusiness(body, id)) return json({ ok: false, error: "Completa ID, nombre, tipo e información. El ID debe usar letras minúsculas, números o guiones." }, 400);
          if (ids.includes(id)) return json({ ok: false, error: "Ya existe un negocio con ese ID." }, 409);
          const business = { id, name: body.name.trim(), type: body.type.trim(), knowledge: body.knowledge, catalog: typeof body.catalog === "string" ? body.catalog : "", media: body.media && typeof body.media === "object" ? body.media : null, notificationTopic: typeof body.notificationTopic === "string" ? body.notificationTopic.trim() : "", whatsappPhoneNumberId: typeof body.whatsappPhoneNumberId === "string" ? body.whatsappPhoneNumberId.trim() : "", automationEnabled: true };
          await env.BUSINESSES_KV.put("business:" + id, JSON.stringify(business));
          await env.BUSINESSES_KV.put("businesses:index", JSON.stringify([...ids, id]));
          return json({ ok: true, business });
        }
        const match = url.pathname.match(/^\/api\/businesses\/([a-z0-9-]{2,40})$/);
        if (match && request.method === "PUT") {
          const id = match[1];
          if (!ids.includes(id)) return json({ ok: false, error: "No se encontró ese negocio." }, 404);
          const body = await request.json();
          if (!validBusiness(body, id)) return json({ ok: false, error: "Nombre, tipo e información son obligatorios. Máximo 30 000 caracteres de información." }, 400);
          const previousBusiness = await env.BUSINESSES_KV.get("business:" + id, "json");
          const business = { id, name: body.name.trim(), type: body.type.trim(), knowledge: body.knowledge, catalog: typeof body.catalog === "string" ? body.catalog : "", media: body.media && typeof body.media === "object" ? body.media : null, notificationTopic: typeof body.notificationTopic === "string" ? body.notificationTopic.trim() : "", whatsappPhoneNumberId: typeof body.whatsappPhoneNumberId === "string" ? body.whatsappPhoneNumberId.trim() : "", automationEnabled: previousBusiness?.automationEnabled !== false };
          await env.BUSINESSES_KV.put("business:" + id, JSON.stringify(business));
          return json({ ok: true, business });
        }
        return json({ ok: false, error: "Ruta no encontrada." }, 404);
      } catch (error) {
        return json({ ok: false, error: error.message || "Error al acceder a la base de datos." }, 500);
      }
    }

    if (url.pathname === "/businesses" && request.method === "GET") {
      try {
        const ids = await ensureSeeded(env);
        const businesses = [];
        for (const id of ids) {
          const item = await env.BUSINESSES_KV.get("business:" + id, "json");
          if (item) businesses.push({ id: item.id, name: item.name, type: item.type });
        }
        return json({ ok: true, businesses });
      } catch (error) {
        return json({ ok: false, error: error.message || "No se pudo cargar la lista." }, 503);
      }
    }

    if (url.pathname === "/test" && request.method === "POST") {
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
        const business = await getBusiness(env, String(body.businessId || "suu-sushi"));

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

        let reply = (data.candidates?.[0]?.content?.parts || [])
          .map(part => part.text || "")
          .join("")
          .trim();

        const media = getMediaForMessage(message, business, body.history || []);
        const normalizedMessage = message.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase();
        const isCartaRequest = /\\b(carta|menu)\\b/.test(normalizedMessage);
        const isCartaMedia = media.length > 0 && media.every(item => /^carta/i.test(item.label));

        // Para solicitudes de carta con imágenes de carta configuradas, usar una respuesta fija y breve.
        if (media.length >= 8) {
          reply = "¡Claro! Aquí tienes nuestras opciones. ¿Cuál te interesa?";
        } else if (isCartaRequest && isCartaMedia) {
          reply = "¡Claro! Aquí tienes nuestra carta. ¿Cuál te interesa?";
        }

        if (!reply) return json({ ok: false, error: "Gemini no devolvió texto. Intenta nuevamente." }, 502);

        // Avisar cuando el cliente responde después de que Dyson Store solicitó su ubicación.
        const conversationHistory = Array.isArray(body.history) ? body.history : [];
        const previousAssistantMessage = [...conversationHistory].reverse().find(item =>
          item &&
          (item.role === "model" || item.role === "assistant") &&
          typeof item.text === "string"
        );
        const locationWasRequested = Boolean(
          previousAssistantMessage && /ubicaci[oó]n|direcci[oó]n|d[oó]nde\s+(?:se\s+)?encuentra/i.test(previousAssistantMessage.text)
        );
        const locationLooksProvided = /\d|\b(calle|avenida|av\.?|jir[oó]n|jr\.?|pasaje|urbanizaci[oó]n|san\s+juan|surco|villa|sjl|s\.m\.p\.|mi\s+ubicaci[oó]n)\b/i.test(message);
        let notificationSent = null;
        if (locationWasRequested && locationLooksProvided && business.notificationTopic) {
          notificationSent = await sendBusinessAttentionNotification(business.notificationTopic, business.name);
        }

        return json({ ok: true, businessId: business.id, reply, media, notificationSent });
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
    <p>Prueba la atención y administra la información de cada negocio desde aquí.</p>
    <section style="border:1px solid #d9e9e1;padding:14px;border-radius:12px;margin:18px 0">
      <h3 style="margin-top:0">Administrar negocios</h3>
      <input id="adminPassword" type="password" placeholder="Contraseña de administrador">
      <button id="adminLogin" type="button">Entrar al panel</button>
      <p id="adminStatus"><small>El panel está protegido. La contraseña no se guarda en el navegador.</small></p>
      <div id="adminPanel" hidden>
        <label for="businessList">Negocio existente</label>

        <section style="border:1px solid #d9e9e1;padding:12px;border-radius:10px;margin:12px 0">
          <strong>Control general del sistema</strong>
          <label style="display:flex;align-items:center;gap:10px;margin-top:10px">
            <input id="globalAutomationToggle" type="checkbox" style="width:auto">
            <span id="globalAutomationLabel">Cargando estado...</span>
          </label>
          <small>Apaga este interruptor para pausar las respuestas automáticas de todos los negocios.</small>
        </section>
        <section style="border:1px solid #d9e9e1;padding:12px;border-radius:10px;margin:12px 0">
          <strong>Control del negocio seleccionado</strong>
          <label style="display:flex;align-items:center;gap:10px;margin-top:10px">
            <input id="businessAutomationToggle" type="checkbox" style="width:auto">
            <span id="businessAutomationLabel">Selecciona un negocio</span>
          </label>
          <small>Este interruptor afecta únicamente al negocio seleccionado.</small>
          <p id="automationStatus" role="status" style="font-size:13px;margin:8px 0 0"></p>
        </section>
        <select id="businessList" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #b9d9cc;border-radius:9px;margin:6px 0"></select>
        <button id="newBusiness" type="button" style="background:#71877d">Crear negocio nuevo</button>
        <label for="businessId">ID (ej.: mi-negocio)</label><input id="businessId" placeholder="mi-negocio">
        <label for="businessName">Nombre</label><input id="businessName" placeholder="Nombre del negocio">
        <label for="businessType">Tipo de negocio</label><input id="businessType" placeholder="Ej.: tienda de ropa">\n        <label for="businessNotificationTopic">Tópico ntfy para notificaciones (opcional)</label><input id="businessNotificationTopic" placeholder="Ej.: nombre-unico-del-negocio">\n        <label for="businessPhoneNumberId">Identificador del número de WhatsApp en YCloud (cuando esté conectado)</label><input id="businessPhoneNumberId" placeholder="Se añadirá después de conectar YCloud">\n        <small>No introduzcas el número telefónico del cliente. Este campo identifica el número empresarial receptor.</small>\n        <small>Usa un tópico distinto por negocio. Si lo dejas vacío, no se enviarán notificaciones.</small>
        <label for="businessKnowledge">Información y reglas del negocio</label><textarea id="businessKnowledge" rows="7" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #b9d9cc;border-radius:9px;font:14px Arial"></textarea>
        <label for="businessCatalog">Catálogo de productos y precios (opcional)</label><textarea id="businessCatalog" rows="10" placeholder="Producto — Categoría — Precio&#10;Ej.: Olla arrocera — Hogar — S/79" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #b9d9cc;border-radius:9px;font:14px Arial"></textarea>
        <small>Un producto por línea. Puedes pegar aquí el catálogo completo. Máximo 60 000 caracteres.</small>
        <label for="businessMedia">Imágenes (JSON opcional)</label><textarea id="businessMedia" rows="5" placeholder='{"base":"https://.../","files":{"carta1":["Carta","carta.jpg"]}}' style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #b9d9cc;border-radius:9px;font:14px monospace"></textarea>
        <button id="saveBusiness" type="button">Guardar negocio</button>
        <p id="saveStatus" role="status" style="font-size:14px;white-space:pre-wrap;margin:10px 0;color:#245b45"></p>
        <small>La información se guarda en Cloudflare KV. El ID de un negocio existente no se puede cambiar.</small>
      </div>
    </section>
    <form id="form">
      <label for="chatBusiness">Probar atención de:</label>
      <select id="chatBusiness" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #b9d9cc;border-radius:9px;margin:6px 0 12px"></select>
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
    const chatBusiness = document.getElementById("chatBusiness");
    const history = [];
    fetch("/businesses").then(r => r.json()).then(data => {
      chatBusiness.replaceChildren();
      for (const b of (data.businesses || [])) {
        const option = document.createElement("option");
        option.value = b.id; option.textContent = b.name;
        chatBusiness.append(option);
      }
    }).catch(() => { chatBusiness.textContent = "No se pudo cargar"; });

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
        heading.textContent = item.role === "user" ? "Tú" : (chatBusiness.selectedOptions[0]?.textContent || "Negocio");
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


    const adminPassword = document.getElementById("adminPassword");
    const adminStatus = document.getElementById("adminStatus");
    const adminPanel = document.getElementById("adminPanel");
    const businessList = document.getElementById("businessList");
    let adminBusinesses = [];
    let editingId = null;
    async function adminRequest(path, options = {}) {
      const response = await fetch(path, { ...options, headers: { "content-type": "application/json", "authorization": "Bearer " + adminPassword.value, ...(options.headers || {}) } });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "No se pudo completar la operación.");
      return data;
    }
    function fillBusiness(b) {
      editingId = b ? b.id : null;
      document.getElementById("businessId").value = b ? b.id : "";
      document.getElementById("businessId").disabled = Boolean(b);
      document.getElementById("businessName").value = b ? b.name : "";
      document.getElementById("businessType").value = b ? b.type : "";\n      document.getElementById("businessNotificationTopic").value = b && b.notificationTopic ? b.notificationTopic : (b && b.id === "dyson-store" ? "dyson-alert-7k9p2x-m4v8q6-t3n5" : "");\n      document.getElementById("businessPhoneNumberId").value = b && b.whatsappPhoneNumberId ? b.whatsappPhoneNumberId : "";
      document.getElementById("businessKnowledge").value = b ? b.knowledge : "";
      document.getElementById("businessCatalog").value = b && typeof b.catalog === "string" ? b.catalog : "";
      document.getElementById("businessMedia").value = b && b.media ? JSON.stringify(b.media, null, 2) : "";
    }
    async function loadBusinesses() {
      const data = await adminRequest("/api/businesses");
      adminBusinesses = data.businesses;
      businessList.replaceChildren();
      for (const b of adminBusinesses) {
        const option = document.createElement("option");
        option.value = b.id; option.textContent = b.name + " (" + b.id + ")";
        businessList.append(option);
      }
      if (adminBusinesses.length) {
        businessList.disabled = false;
        businessList.value = editingId && adminBusinesses.some(b => b.id === editingId) ? editingId : adminBusinesses[0].id;
        fillBusiness(adminBusinesses.find(b => b.id === businessList.value));
        await refreshAutomationControls();
      } else { businessList.disabled = true; fillBusiness(null); }
    }
    document.getElementById("adminLogin").addEventListener("click", async () => {
      adminStatus.textContent = "Comprobando acceso...";
      try { await loadBusinesses(); adminPanel.hidden = false; adminStatus.textContent = "Acceso autorizado."; }
      catch (e) { adminPanel.hidden = true; adminStatus.textContent = e.message; }
    });
    businessList.addEventListener("change", async () => { fillBusiness(adminBusinesses.find(b => b.id === businessList.value)); try { await refreshAutomationControls(); } catch (e) { document.getElementById("automationStatus").textContent = e.message; } });

    async function refreshAutomationControls() {
      const globalToggle = document.getElementById("globalAutomationToggle");
      const businessToggle = document.getElementById("businessAutomationToggle");
      const globalLabel = document.getElementById("globalAutomationLabel");
      const businessLabel = document.getElementById("businessAutomationLabel");
      const status = document.getElementById("automationStatus");
      const global = await adminRequest("/api/automation");
      globalToggle.checked = global.enabled;
      globalLabel.textContent = global.enabled ? "Sistema general activado" : "Sistema general pausado";
      const selected = adminBusinesses.find(b => b.id === businessList.value);
      if (!selected) {
        businessToggle.checked = false;
        businessToggle.disabled = true;
        businessLabel.textContent = "Selecciona un negocio";
        return;
      }
      const enabled = selected.automationEnabled !== false;
      businessToggle.disabled = false;
      businessToggle.checked = enabled;
      businessLabel.textContent = enabled ? selected.name + ": respuestas activadas" : selected.name + ": respuestas pausadas";
      status.textContent = "";
    }
    document.getElementById("globalAutomationToggle").addEventListener("change", async event => {
      const toggle = event.currentTarget;
      toggle.disabled = true;
      try {
        await adminRequest("/api/automation", { method: "PUT", body: JSON.stringify({ enabled: toggle.checked }) });
        await refreshAutomationControls();
      } catch (e) {
        toggle.checked = !toggle.checked;
        document.getElementById("automationStatus").textContent = "No se pudo cambiar el estado: " + e.message;
      } finally { toggle.disabled = false; }
    });
    document.getElementById("businessAutomationToggle").addEventListener("change", async event => {
      const toggle = event.currentTarget;
      const id = businessList.value;
      toggle.disabled = true;
      try {
        const data = await adminRequest("/api/businesses/" + id + "/automation", { method: "PUT", body: JSON.stringify({ enabled: toggle.checked }) });
        const item = adminBusinesses.find(b => b.id === id);
        if (item) item.automationEnabled = data.enabled;
        await refreshAutomationControls();
      } catch (e) {
        toggle.checked = !toggle.checked;
        document.getElementById("automationStatus").textContent = "No se pudo cambiar el estado: " + e.message;
      } finally { toggle.disabled = false; }
    });
    document.getElementById("newBusiness").addEventListener("click", () => { businessList.value = ""; fillBusiness(null); });
    document.getElementById("saveBusiness").addEventListener("click", async () => {
      const status = document.getElementById("saveStatus");
      const button = document.getElementById("saveBusiness");
      button.disabled = true;
      button.textContent = "Guardando...";
      status.textContent = "Enviando información a Cloudflare KV...";
      try {
        const id = document.getElementById("businessId").value.trim().toLowerCase();
        const body = { id, name: document.getElementById("businessName").value, type: document.getElementById("businessType").value, notificationTopic: document.getElementById("businessNotificationTopic").value.trim(), whatsappPhoneNumberId: document.getElementById("businessPhoneNumberId").value.trim(), knowledge: document.getElementById("businessKnowledge").value, catalog: document.getElementById("businessCatalog").value, media: null };
        const mediaText = document.getElementById("businessMedia").value.trim();
        if (mediaText) body.media = JSON.parse(mediaText);
        const path = editingId ? "/api/businesses/" + editingId : "/api/businesses";
        await adminRequest(path, { method: editingId ? "PUT" : "POST", body: JSON.stringify(body) });
        editingId = id;
        await loadBusinesses();
        businessList.value = id;
        fillBusiness(adminBusinesses.find(b => b.id === id));
        status.textContent = "¡Negocio guardado correctamente!";
        adminStatus.textContent = "Cambios guardados en Cloudflare KV.";
      } catch (e) {
        status.textContent = "No se pudo guardar: " + (e.message || "Error desconocido.");
        adminStatus.textContent = "Revisa el mensaje debajo del botón Guardar negocio.";
      } finally {
        button.disabled = false;
        button.textContent = "Guardar negocio";
      }
    });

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
          body: JSON.stringify({ businessId: chatBusiness.value || "suu-sushi", message, history: history.slice(0, -1) })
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
    "access-control-allow-methods": "GET, POST, PUT, OPTIONS",
    "access-control-allow-headers": "content-type, authorization"
  };
}
