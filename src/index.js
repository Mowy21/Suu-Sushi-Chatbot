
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
- OBLIGATORIO PARA DYSON STORE: en el primer mensaje de cada conversación nueva, comienza con un saludo breve usando esta idea: «¡Hola! Bienvenido(a) a Dyson Store». No uses una bienvenida larga ni agregues frases como «será un gusto ayudarte». Inmediatamente después, responde la consulta concreta del cliente. Si ya mencionó un producto, identifica el producto, indica la información solicitada y continúa el proceso sin preguntarle qué busca ni hacer preguntas repetidas. Ejemplo: «¡Hola! Bienvenido(a) a Dyson Store. El pelador eléctrico está a S/39.00. ¿Te gustaría continuar con tu pedido?». Para los demás negocios, saluda brevemente usando el nombre de su propio negocio.
- Después del primer mensaje, no repitas la bienvenida ni agregues saludos innecesarios en cada respuesta. Mantén un trato amable y cercano durante toda la conversación; puedes usar emojis pertinentes con moderación, especialmente 💜, 😊, 👋 y ✅ cuando encajen.
- Evita frases acartonadas y respuestas excesivamente formales.
- FORMATO PARA WHATSAPP: responde en texto plano. No uses Markdown ni marcas como **, __, *, _, # o bloques de código. No encierres palabras entre asteriscos para simular negritas; usa frases claras, saltos de línea y emojis moderados.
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

function shouldAutomationRespond(globalEnabled, businessEnabled) {
  return globalEnabled === true && businessEnabled === true;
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
  const purchaseWorkflow = business.id === "dyson-store" ? `\n\nPROCESO DE VENTA DE DYSON STORE (EXCLUSIVO DE ESTE NEGOCIO)
- La mayoría de las ventas se dirigen a clientes de provincias que llegan desde anuncios. Da prioridad a explicar el envío interprovincial por SHALOM, pero no rechaces ni des por imposible una compra desde Lima u otra zona: consulta el destino y deriva cualquier excepción al equipo.
- Cuando pregunten por envíos, explica de forma breve que se realizan mediante SHALOM y que el tiempo estimado de llegada es de 24 a 72 horas, dependiendo del destino. No garantices una fecha exacta.
- Si preguntan cómo comprar, explica el proceso: se separa el producto con un adelanto de S/15.00, que se descuenta del precio total; luego se registran los datos y se coordina el envío por SHALOM.
- Cuando el cliente confirme que desea separar o comprar, envía un único mensaje claro y ordenado para solicitar los datos de registro, con este formato:
«¡Genial! 😃 Vamos a preparar tu pedido.
Para registrar tu compra y coordinar el envío, por favor compárteme los siguientes datos:
📌 Nombre completo:
📌 DNI:
📌 Número de celular:
📌 Agencia SHALOM de destino:
📌 Departamento:
😊 ¡Con estos datos podremos continuar con el registro de tu pedido!
💜 ¡Gracias por elegir DYSON STORE!»
- Antes de enviar esa plantilla, revisa todo el historial. Incluye únicamente los campos que el cliente todavía no haya proporcionado; conserva los datos ya compartidos y nunca los vuelvas a solicitar. Si ya proporcionó algunos datos, adapta el mensaje y muestra solo los campos pendientes.
- MUY IMPORTANTE: recibir la ubicación o destino NO termina la conversación ni significa que debas dejar de responder. Continúa con el proceso de venta y no derives automáticamente al cliente ni cierres la atención.
- Cuando ya tengas los datos necesarios para registrar la solicitud, explica que para separar el producto se requiere un adelanto de S/15.00, que se descuenta del precio total, y envía los datos de pago: Yape 916449991 (titular indicado: Angel Mor), Plin o transferencia BCP 19439640957069. No inventes otros datos de pago. Si el cliente todavía no indicó nombre completo, DNI o celular, solicita los datos faltantes de forma breve antes de cerrar el registro.
- Después de enviar los datos de pago, invita al cliente a realizar el adelanto de S/15.00 y a enviar el comprobante por este chat. No vuelvas a pedir la ubicación si ya la proporcionó.
- Si el cliente afirma que realizó el pago o envía un comprobante, prepara un resumen ordenado del pedido con producto, cantidad si aplica, precio, adelanto, saldo pendiente, nombre completo, celular, agencia SHALOM y departamento. Incluye el DNI solo como «registrado» o parcialmente oculto; nunca muestres el DNI completo. Indica que el adelanto está pendiente de verificación humana y pregunta: «¿Confirmas que todos estos datos son correctos? Si necesitas corregir algo, indícame qué debo modificar». Todavía NO envíes notificación ni transfieras la conversación.
- Si el cliente corrige algún dato, actualiza el resumen y vuelve a mostrárselo para que lo confirme. Si hace una pregunta, respóndela brevemente y conserva el resumen pendiente. No vuelvas a pedir datos ya proporcionados.
- SOLO cuando el cliente confirme claramente el resumen, responde que derivarás el pedido al equipo, envía la notificación interna incluyendo el resumen y activa la atención humana. El personal verificará el adelanto y gestionará SHALOM, despacho, voucher, códigos y seguimiento.
- Tras la confirmación humana del pago, el equipo podrá registrar el pedido y coordinar el despacho por SHALOM. No simules esa confirmación ni afirmes que el despacho ya se realizó.
- Cuando el equipo confirme el despacho, se compartirá el comprobante/voucher y el número de seguimiento. La referencia operativa indicada por el negocio es enviarlos el mismo día antes de la medianoche, una vez realizado el despacho; no prometas ese plazo si no está confirmado por el equipo.
- No envíes una notificación al personal solo por recibir la ubicación o destino: continúa la venta y solicita el adelanto. La notificación de venta se activa cuando el cliente informa que pagó o envía el comprobante. Si el cliente pide hablar con un asesor, solicita atención humana y activa la notificación interna configurada para Dyson Store.
- No inventes stock, precio, costo de envío, disponibilidad de agencia, despacho ni seguimiento. Si falta un dato, explica que el equipo debe confirmarlo.
- Mantén las respuestas breves, cálidas y claras. No repitas todo el proceso si el cliente solo hizo una pregunta puntual.` : business.id === "suu-sushi" ? `\n\nPROCESO DE PEDIDO DE SUU SUSHI (EXCLUSIVO DE ESTE NEGOCIO)
- La galería inicial ya muestra las opciones disponibles. Después de mostrarla, no vuelvas a enviar imágenes ni enumeres todo el menú en esa conversación.
- Ayuda al cliente a elegir con respuestas breves. Si elige una promo o combo, confirma qué incluye y su precio.
- Para combos de makis, conserva las variedades elegidas y pregunta solo por las que falten.
- Recopila los datos en este orden, una pregunta por mensaje: producto y detalles; nombre; método de pago (Yape, transferencia BCP o efectivo); ubicación de entrega.
- Si el cliente ya dio un dato, no lo vuelvas a pedir. Mantén el pedido y sus detalles en contexto.
- Cuando necesites la ubicación, di exactamente: «¡Perfecto! Para continuar, envíame tu ubicación. Así podremos verificar el costo del delivery según tu zona». No digas «¿cuál es tu ubicación para el delivery en Lima Sur?» ni menciones que el equipo confirmará el costo. Al recibir una ubicación o dirección, no calcules el delivery; indica brevemente que recibiste la ubicación y que continuarán con la coordinación. El sistema enviará una notificación interna al personal.
- No confirmes pedido, pago ni envío. La confirmación final corresponde al personal.` : "";
  const basePrompt = CORE_PROMPT + "\\n\\nINFORMACIÓN DEL NEGOCIO\\n- Nombre: " + business.name + ".\\n- Tipo de negocio: " + business.type + ".\\n\\nINFORMACIÓN Y REGLAS ESPECÍFICAS:\\n" + business.knowledge + catalog + purchaseWorkflow + "\\n\\nResponde usando únicamente la información de este negocio. Si falta un dato, no lo inventes; indica que debe confirmarlo el equipo.";
  return basePrompt + (business.id === "dyson-store" ? `\n\nMEMORIA Y CIERRE DE VENTA DE DYSON STORE
- Usa el historial persistente como memoria. Conserva producto, cantidad, precio, adelanto, saldo y datos ya proporcionados; no vuelvas a preguntar lo mismo.
- Calcula el saldo solo con importes confirmados: precio total menos adelanto. No adivines precios ni importes.
- El adelanto estándar es S/15.00 y se descuenta del total, salvo condición distinta confirmada en el catálogo.
- El saldo contra entrega solo se afirma cuando esa modalidad esté confirmada para el producto y destino.
- SHALOM: comunica 24 a 72 horas como estimado, nunca como garantía.
- Solicita únicamente los datos que falten. No inventes ni reutilices códigos de producto, destino o agencia.
- Si el cliente reporta un pago, indícale que el personal verificará el abono. No afirmes que fue recibido ni confirmado sin validación humana.
- Tras la confirmación humana del adelanto termina la intervención automática. El personal gestiona SHALOM, despacho, voucher, códigos y seguimiento.
- No guardes ni repitas el DNI completo en la memoria conversacional.
- Después de que el cliente reporte el adelanto, la conversación debe quedar en estado «resumen pendiente de confirmación». No transfieras al personal ni envíes NTFY todavía.
- Conserva el resumen pendiente y actualízalo si el cliente corrige datos. Solo una confirmación clara del cliente autoriza el traspaso humano.
` : "");
}

function sanitizeDysonHistory(items) {
  return (Array.isArray(items) ? items : [])
    .filter(item => item && ["user", "model"].includes(item.role) && typeof item.text === "string")
    .slice(-20)
    .map(item => ({ role: item.role, text: item.text.slice(0, 2000).replace(/\b\d{8}\b/g, "[DNI oculto]") }));
}


function cleanWhatsAppText(value) {
  return String(value || "")
    // WhatsApp recibe texto plano: elimina marcas Markdown para que no aparezcan asteriscos.
    .replace(/\\*\\*(.*?)\\*\\*/gs, "$1")
    .replace(/__(.*?)__/gs, "$1")
    .replace(/(?<!\\w)\\*([^*\\n]+)\\*(?!\\w)/g, "$1")
    .replace(/(?<!\\w)_([^_\\n]+)_(?!\\w)/g, "$1")
    .replace(/`{1,3}/g, "")
    .replace(/^\\s{0,3}#{1,6}\\s+/gm, "")
    .trim();
}

function isDysonSummaryConfirmation(message) {
  const normalized = String(message || "").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[¡!¿?.,;:]/g, " ").replace(/\s+/g, " ").trim();
  if (/\b(no|pero|aunque|corrige|corregir|cambia|cambiar|esta mal|incorrecto|falta|error)\b/.test(normalized)) return false;
  return /^(si|confirmo|confirmado|correcto|correcta|son correctos|son correctas|todo correcto|todos correctos|todas correctas|datos correctos|datos son correctos|todo esta correcto|todos estan correctos|todas estan correctas|esta correcto|esta correcta|los datos correctos|los datos son correctos|los datos estan correctos|todos los datos correctos|todos los datos estan correctos|confirmo los datos|asi es|de acuerdo|conforme|esta bien|todo esta bien|esta todo correcto|todo esta correcto|apruebo)(\s|$)/.test(normalized);
}

async function classifyDysonSummaryResponse(message, conversationState, apiKey) {
  if (!apiKey || !conversationState?.summaryAwaitingConfirmation || !conversationState?.pendingSummary) return "INCIERTO";
  const history = Array.isArray(conversationState.history) ? conversationState.history : [];
  const lastAssistantMessage = [...history].reverse().find(item => item?.role === "model" && typeof item.text === "string");
  const priorQuestion = String(lastAssistantMessage?.text || "");
  const normalizedQuestion = priorQuestion.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (!/(datos|resumen).{0,120}(correct|confirm|esta bien|todo bien)|(correct|confirm).{0,120}(datos|resumen)/.test(normalizedQuestion)) return "INCIERTO";
  try {
    const recentHistory = history.slice(-8).map(item => ({
      role: item.role === "model" ? "assistant" : "user",
      text: String(item.text || "").slice(0, 1200)
    }));
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: "Clasifica si el cliente acepta el RESUMEN DE SU PEDIDO que el asistente acaba de mostrar y luego preguntó si los datos son correctos. Usa el historial y el contexto. Responde solo JSON válido: {\"intent\":\"CONFIRMADO\"}, {\"intent\":\"CORREGIR\"} o {\"intent\":\"INCIERTO\"}. CONFIRMADO: aceptación clara del resumen, incluso respuestas breves como sí, si, así, así es, correcto, está bien, todo bien, dale o de acuerdo, cuando responden a esa pregunta. CORREGIR: indica que algún dato está mal, quiere cambiarlo, rechaza o señala un error. INCIERTO: no responde claramente a la pregunta de confirmación, hace otra consulta, saluda, responde a otra pregunta o no hay contexto suficiente. Un sí aislado NO confirma si el último mensaje del asistente no pidió confirmar el resumen. Si incluye corrección o negación, nunca es CONFIRMADO. No supongas intención." }] },
        contents: [{ role: "user", parts: [{ text: "RESUMEN PENDIENTE:\n" + String(conversationState.pendingSummary).slice(0, 3000) + "\n\nHISTORIAL RECIENTE:\n" + recentHistory.map(item => item.role + ": " + item.text).join("\n") + "\n\nRESPUESTA ACTUAL DEL CLIENTE:\n" + String(message).slice(0, 1000) }] }],
        generationConfig: { temperature: 0, maxOutputTokens: 80, responseMimeType: "application/json" }
      })
    });
    if (!response.ok) return "INCIERTO";
    const data = await response.json();
    const raw = (data.candidates?.[0]?.content?.parts || []).map(part => part.text || "").join("").trim();
    const parsed = JSON.parse(raw.replace(/^\x60{3}(?:json)?\s*/i, "").replace(/\s*\x60{3}$/, ""));
    return ["CONFIRMADO", "CORREGIR", "INCIERTO"].includes(parsed.intent) ? parsed.intent : "INCIERTO";
  } catch (error) {
    console.error("No se pudo clasificar la confirmación del resumen Dyson:", error);
    return "INCIERTO";
  }
}
function buildDysonOrderMemory(history) {
  const transcript = history.map(item => item.role + ": " + item.text).join("\n").slice(-9000);
  const normalized = transcript.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  let stage = "consulta";
  if (/\b(quiero|deseo|separar|comprar|pedido|llevar)\b/.test(normalized)) stage = "interesado";
  if (/nombre completo|dni|numero de celular|destino|agencia de shalom/.test(normalized)) stage = "datos_pendientes";
  if (/yape|plin|transferencia|adelanto de s\/?\s*15|realizar el adelanto/.test(normalized)) stage = "esperando_adelanto";
  if (/ya pague|ya realice el pago|te envie el comprobante|adjunto el comprobante|pago realizado/.test(normalized)) stage = "adelanto_reportado";
  return {
    stage,
    transcript,
    updatedAt: new Date().toISOString(),
    policy: "El pago reportado no equivale a pago confirmado. El personal verifica el adelanto y gestiona todo lo posterior."
  };
}


async function loadDysonCatalogPrompt() {
  const fallback = [
    "- Pelador eléctrico: S/39.00. Pela frutas y verduras; es recargable.",
    "- Aire acondicionado y calefactor 2 en 1, 1800 W: S/139.00.",
    "- Ahuyentador de mosquitos 2 en 1: S/49.00."
  ].join("\n");
  try {
    const response = await fetch("https://raw.githubusercontent.com/Mowy21/Suu-Sushi-Chatbot/main/catalogo-dyson/catalogo.json", { cf: { cacheTtl: 300, cacheEverything: true } });
    if (!response.ok) throw new Error("No se pudo consultar el catálogo oficial.");
    const catalog = await response.json();
    const lines = Object.entries(catalog.files || {}).map(([key, entry]) => {
      const product = catalog.products?.[key];
      if (!product || !Array.isArray(entry) || !entry[0]) return "";
      return "- " + String(entry[0]) + ": S/" + Number(product.price).toFixed(2) + ". " + String(product.description || "");
    }).filter(Boolean);
    return lines.length ? lines.join("\n") : fallback;
  } catch (error) {
    console.error("No se pudo cargar el catálogo oficial de Dyson Store:", error);
    return fallback;
  }
}

async function loadDysonVisionReferenceParts() {
  const catalogUrl = "https://raw.githubusercontent.com/Mowy21/Suu-Sushi-Chatbot/main/catalogo-dyson/catalogo.json";
  const response = await fetch(catalogUrl, { cf: { cacheTtl: 300, cacheEverything: true } });
  if (!response.ok) throw new Error("No se pudo cargar el catálogo visual de Dyson Store.");
  const catalog = await response.json();
  const parts = [];
  for (const [key, entry] of Object.entries(catalog.files || {})) {
    const product = catalog.products?.[key];
    if (!product || !Array.isArray(entry) || !entry[1]) continue;
    const imageUrl = new URL(encodeURIComponent(entry[1]), catalog.base).toString();
    const imageResponse = await fetch(imageUrl, { cf: { cacheTtl: 3600, cacheEverything: true } });
    if (!imageResponse.ok) continue;
    const mimeType = imageResponse.headers.get("content-type") || "image/jpeg";
    if (!mimeType.startsWith("image/")) continue;
    const bytes = new Uint8Array(await imageResponse.arrayBuffer());
    if (bytes.length > 5 * 1024 * 1024) continue;
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += 0x8000) binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
    parts.push({ text: "REFERENCIA DEL CATÁLOGO: " + String(entry[0]) + ". Precio: S/" + Number(product.price).toFixed(2) + ". Descripción: " + String(product.description || "") });
    parts.push({ inline_data: { mime_type: mimeType, data: btoa(binary) } });
  }
  return parts;
}

async function classifyDeliveryLocationMessage(message, apiKey) {
  if (!apiKey || !message) return false;
  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: "Clasifica el mensaje de un cliente que acaba de recibir una solicitud de ubicación para delivery. Responde únicamente LOCATION si el texto es una dirección, distrito, urbanización, barrio, asentamiento, referencia o nombre de lugar que indique dónde entregar, aunque sea informal o sin números. Ejemplos: Valle Hermoso VMT, Las Gardenias SJM, Pamplona Alta. Responde OTHER si es una pregunta, saludo, consulta sobre productos, precios o promociones, comentario o cualquier texto que no indique un lugar. No supongas que una consulta es ubicación." }] },
        contents: [{ role: "user", parts: [{ text: String(message).slice(0, 500) }] }],
        generationConfig: { temperature: 0, maxOutputTokens: 5 }
      })
    });
    if (!response.ok) return false;
    const data = await response.json();
    const result = (data.candidates?.[0]?.content?.parts || []).map(part => part.text || "").join("").trim().toUpperCase();
    return result.includes("LOCATION");
  } catch (error) {
    console.error("No se pudo clasificar el mensaje como ubicación:", error);
    return false;
  }
}

async function sendBusinessAttentionNotification(topic, businessName, orderSummary = "", alertType = "pedido") {
  if (!topic || typeof topic !== "string" || !topic.trim()) {
    return { ok: false, error: "No hay un tópico ntfy configurado para este negocio." };
  }

  const endpoint = "https://ntfy.sh/" + encodeURIComponent(topic.trim());
  const headers = {
    "Content-Type": "text/plain; charset=utf-8",
    "Title": businessName || "Atención",
    "Priority": "high",
    "Tags": "bell"
  };
  const body = alertType === "asesor"
    ? "SOLICITUD DE ATENCIÓN HUMANA.\n\n" + (orderSummary || "El cliente solicitó hablar con una persona.") + "\n\nEntra al chat desde WhatsApp Business y atiende al cliente. Multibot pausará las respuestas automáticas de esta conversación."
    : (orderSummary
      ? "PEDIDO CONFIRMADO POR EL CLIENTE.\n\n" + orderSummary + "\n\nEl cliente confirmó este resumen. Verifica el comprobante del adelanto y continúa la gestión."
      : "Un cliente confirmó el resumen de su pedido después de reportar el adelanto. Revisa los datos y valida el comprobante.");
  const retryableStatuses = new Set([408, 425, 429, 500, 502, 503, 504, 522, 523, 524]);
  let lastError = "No se pudo conectar con ntfy.";

  // Reintenta solo ante errores temporales de red/servidor.
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers,
        body,
        signal: AbortSignal.timeout(10000)
      });
      const responseText = await response.text();

      if (response.ok) return { ok: true };

      const detail = responseText.slice(0, 240) || ("HTTP " + response.status);
      lastError = "ntfy HTTP " + response.status + ": " + detail;
      console.error("ntfy respondió con error (intento " + attempt + "/3):", response.status, detail);

      if (!retryableStatuses.has(response.status) || attempt === 3) {
        return { ok: false, error: lastError };
      }
    } catch (error) {
      const detail = error && error.message ? error.message : String(error);
      lastError = "Error de conexión con ntfy: " + detail.slice(0, 200);
      console.error("Fallo de conexión con ntfy (intento " + attempt + "/3):", detail);

      if (attempt === 3) return { ok: false, error: lastError };
    }

    await new Promise(resolve => setTimeout(resolve, attempt * 1000));
  }

  return { ok: false, error: lastError };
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



function normalizeYCloudPhone(value) {
  return String(value || "").replace(/\D/g, "");
}

// Conserva solo los campos útiles del anuncio Click-to-WhatsApp.
// Se aceptan variantes de ubicación para tolerar diferencias de esquema del proveedor.
function extractYCloudReferral(event, inbound) {
  const candidates = [
    inbound?.referral,
    inbound?.context?.referral,
    event?.referral
  ];
  const source = candidates.find(item => item && typeof item === "object");
  if (!source) return null;
  const fields = ["source_type", "source_id", "source_url", "headline", "body",
    "media_type", "image_url", "video_url", "thumbnail_url", "ctwa_clid"];
  const referral = {};
  for (const field of fields) {
    const value = source[field];
    if (typeof value === "string" && value.trim()) {
      referral[field] = value.trim().slice(0, field.endsWith("_url") ? 1500 : 1000);
    }
  }
  return Object.keys(referral).length ? referral : null;
}

// Convierte los datos del anuncio en contexto explícito para Gemini.
// La referencia puede identificar una campaña amplia, no necesariamente el producto exacto.
function buildAdReferralPrompt(referral, entryMessage = "") {
  if ((!referral || typeof referral !== "object") && !entryMessage) return "";
  const fields = [
    ["Título del anuncio", referral?.headline],
    ["Texto del anuncio", referral?.body],
    ["ID del anuncio", referral?.source_id],
    ["Enlace del anuncio", referral?.source_url],
    ["Tipo de medio", referral?.media_type],
    ["Texto de origen", referral?.source_type],
    ["Mensaje inicial asociado al anuncio", entryMessage]
  ].filter(([, value]) => typeof value === "string" && value.trim());
  if (!fields.length) return "";
  return "\\n\\nCONTEXTO DEL ANUNCIO DE META (INFORMACIÓN DE REFERENCIA):\\n" +
    fields.map(([label, value]) => label + ": " + value.slice(0, 1500)).join("\\n") +
    "\\nInstrucciones para interpretar el inicio de la conversación:\\n" +
    "- El mensaje inicial asociado al anuncio puede ser un texto prellenado por Facebook o Instagram, por ejemplo «¡Hola! ¡Quiero mi pelador eléctrico!». Trátalo como una señal importante de qué producto llamó la atención del cliente, aunque después escriba solamente «más información», «hola» o «quiero esto».\\n" +
    "- Si el mensaje inicial nombra claramente un producto que existe en el catálogo, continúa la atención sobre ese producto: confirma su nombre y precio y haz una pregunta breve para avanzar. No vuelvas a preguntar qué producto busca.\\n" +
    "- Si el mensaje inicial solo expresa interés general («quiero esto», «más información») y el anuncio no identifica un producto concreto, pregunta qué producto o categoría le interesa.\\n" +
    "- Distingue el texto prellenado del anuncio de las nuevas preguntas del cliente; conserva ambos como contexto de una misma conversación.\\n" +
    "- No afirmes que conoces el producto exacto si el anuncio muestra una campaña general o un catálogo amplio.\\n" +
    "- No inventes productos, precios, características, promociones ni disponibilidad que no estén en el catálogo del negocio.";
}

async function identifyYCloudBusiness(env, event) {
  const inbound = event && event.whatsappInboundMessage;
  if (!inbound || typeof inbound !== "object") return null;

  // Datos verificados de Dyson Store en YCloud. El webhook entrega wabaId y "to",
  // no el Phone Number ID; por eso se comprueban ambos campos del evento.
  const routing = [{
    businessId: "dyson-store",
    wabaId: "2604431649987626",
    businessPhone: "51916449991",
    phoneNumberId: "1262993700237151"
  }];

  const wabaId = String(inbound.wabaId || "");
  const destination = normalizeYCloudPhone(inbound.to);
  const route = routing.find(item =>
    item.wabaId === wabaId &&
    normalizeYCloudPhone(item.businessPhone) === destination
  );
  if (!route) return null;

  // Modo de pruebas Dyson: solo procesa mensajes del número autorizado en Cloudflare.
  // Si la variable no está configurada, se bloquean todos los remitentes por seguridad.
  if (route.businessId === "dyson-store") {
    const allowedTestPhone = normalizeYCloudPhone(env.DYSON_TEST_ALLOWED_PHONE);
    const senderPhone = normalizeYCloudPhone(inbound.from);
    if (!allowedTestPhone || !senderPhone || senderPhone !== allowedTestPhone) {
      console.log("Dyson Store: mensaje ignorado por lista blanca de pruebas.");
      return null;
    }
  }

  const business = await env.BUSINESSES_KV.get("business:" + route.businessId, "json");
  if (!business) return null;
  if (business.whatsappPhoneNumberId &&
      business.whatsappPhoneNumberId !== route.phoneNumberId) return null;

  return {
    businessId: business.id,
    businessName: business.name,
    phoneNumberId: route.phoneNumberId,
    wabaId,
    businessPhone: inbound.to,
    customerPhone: inbound.from || "",
    customerName: inbound.customerProfile?.name || "",
    messageType: inbound.type || "unknown",
    messageText: inbound.type === "text" ? (inbound.text?.body || "") : "",
    referral: extractYCloudReferral(event, inbound)
  };
}


async function verifyYCloudSignature(rawBody, signatureHeader, secret) {
  if (!secret || !signatureHeader) return false;
  const parts = signatureHeader.split(",").map(part => part.trim().split("=", 2));
  const timestamps = parts.filter(([key]) => key === "t").map(([, value]) => value);
  const signatures = parts.filter(([key]) => key === "s").map(([, value]) => value);
  if (timestamps.length !== 1 || !/^\d{1,12}$/.test(timestamps[0])) return false;
  const timestamp = timestamps[0];
  if (Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp)) > 300) return false;
  const encoder = new TextEncoder();
  const prefix = encoder.encode(timestamp + ".");
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signedPayload = new Uint8Array(prefix.length + rawBody.length);
  signedPayload.set(prefix, 0);
  signedPayload.set(rawBody, prefix.length);
  const digest = new Uint8Array(await crypto.subtle.sign("HMAC", key, signedPayload));
  const expected = Array.from(digest, byte => byte.toString(16).padStart(2, "0")).join("");
  return signatures.some(signature => {
    if (!/^[a-fA-F0-9]{64}$/.test(signature)) return false;
    let mismatch = 0;
    for (let i = 0; i < expected.length; i++) mismatch |= expected.charCodeAt(i) ^ signature.toLowerCase().charCodeAt(i);
    return mismatch === 0;
  });
}


async function sendYCloudTextMessage(env, from, to, body, externalId) {
  if (!env.YCLOUD_API_KEY) {
    return { ok: false, error: "Falta configurar YCLOUD_API_KEY en Cloudflare." };
  }
  const fromE164 = "+" + normalizeYCloudPhone(from);
  const toE164 = "+" + normalizeYCloudPhone(to);
  if (!/^\+\d{8,15}$/.test(fromE164) || !/^\+\d{8,15}$/.test(toE164)) {
    return { ok: false, error: "El número de origen o destino no tiene un formato internacional válido." };
  }
  const response = await fetch("https://api.ycloud.com/v2/whatsapp/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "accept": "application/json",
      "X-API-Key": env.YCLOUD_API_KEY
    },
    body: JSON.stringify({
      from: fromE164,
      to: toE164,
      type: "text",
      text: { body: String(body || "").slice(0, 4096) },
      externalId: String(externalId || "").slice(0, 200)
    })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    return {
      ok: false,
      error: String(data.message || data.error?.message || "YCloud rechazó el mensaje (HTTP " + response.status + ").").slice(0, 500)
    };
  }
  return { ok: true, messageId: data.id || null, status: data.status || "accepted" };
}


async function processChatRequest(env, body) {
  try {
        const message = String(body.message || "").trim();
        const business = await getBusiness(env, String(body.businessId || "suu-sushi"));

        if (!business) return json({ ok: false, error: "No se encontró ese negocio." }, 404);
        if (!message) return json({ ok: false, error: "Escribe un mensaje." }, 400);
        if (message.length > 2000) return json({ ok: false, error: "El mensaje es demasiado largo." }, 400);

        let persistentHistory = null;
        let persistentMemory = null;
        let memoryKey = null;
        let savedConversationState = null;
        let adReferralPrompt = "";
        if (business.id === "dyson-store") {
          // El sistema de atención debe enviar customerPhone al endpoint /chat.
          // Se recupera el anuncio guardado por el webhook para este cliente.
          const customerPhone = normalizeYCloudPhone(body.customerPhone);
          if (customerPhone) {
            const adContext = await env.BUSINESSES_KV.get("dyson:ad-context:" + customerPhone, "json");
            if (adContext?.businessId === "dyson-store") {
              adReferralPrompt = buildAdReferralPrompt(adContext.referral, adContext.entryMessage || "");
            }
          }
          const conversationId = String(body.conversationId || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
          const productionCustomerKey = body.testMode === true ? "" : customerPhone;
          const conversationKey = productionCustomerKey || conversationId;
          if (!conversationKey) return json({ ok: false, error: "Falta el identificador de conversación o el teléfono del cliente." }, 400);
          memoryKey = "dyson:conversation:" + conversationKey;
          const saved = await env.BUSINESSES_KV.get(memoryKey, "json");
          savedConversationState = saved || null;
          persistentHistory = sanitizeDysonHistory(saved?.history || []);
          persistentMemory = saved?.memory || null;

          // Una vez reportado el adelanto, la conversación queda bajo atención humana.
          // No se procesa ni se envía otra respuesta automática en esta conversación.
          if (saved?.handoffRequired === true || (persistentMemory?.stage === "adelanto_reportado" && saved?.summaryAwaitingConfirmation !== true)) {
            return json({
              ok: true,
              blocked: true,
              replied: false,
              reason: "human_handoff",
              businessId: business.id,
              handoffRequired: true,
              message: "Esta conversación está pendiente de atención del personal. El bot ya terminó su intervención."
            });
          }

          persistentHistory.push({ role: "user", text: message.replace(/\b\d{8}\b/g, "[DNI oculto]").slice(0, 2000) });
          persistentHistory = persistentHistory.slice(-20);

          // El traspaso ocurre únicamente después de que el cliente confirme el resumen.
          const summaryIntent = saved?.summaryAwaitingConfirmation === true
            ? (saved.confirmationNotificationSentAt
              ? "CONFIRMADO"
              : await classifyDysonSummaryResponse(message, saved, env.GEMINI_API_KEY))
            : "INCIERTO";
          if (saved?.summaryAwaitingConfirmation === true && summaryIntent === "CONFIRMADO") {
            const summary = String(saved.pendingSummary || "Resumen del pedido no disponible.");
            const handoffReply = "¡Gracias por confirmar los datos! ✅\nVoy a derivar tu pedido al equipo de Dyson Store para que revise el adelanto y continúe con la coordinación. Te atenderán por este medio. 💜";
            const completedHistory = [...persistentHistory, { role: "model", text: handoffReply }].slice(-20);
            const memory = buildDysonOrderMemory(completedHistory);
            const notificationAlreadySent = Boolean(saved.confirmationNotificationSentAt);
            const notificationResult = notificationAlreadySent
              ? { ok: true, skipped: true }
              : await sendBusinessAttentionNotification(
                  business.notificationTopic || "dyson-alert-7k9p2x-m4v8q6-t3n5",
                  business.name,
                  summary
                );
            await env.BUSINESSES_KV.put(memoryKey, JSON.stringify({
              businessId: business.id,
              history: completedHistory,
              memory,
              summaryAwaitingConfirmation: false,
              pendingSummary: summary,
              handoffRequired: true,
              handoffAt: new Date().toISOString(),
              handoffReason: "resumen_confirmado",
              confirmationNotificationSentAt: notificationResult.ok
                ? (saved.confirmationNotificationSentAt || new Date().toISOString())
                : (saved.confirmationNotificationSentAt || null),
              confirmationNotificationError: notificationResult.error || null
            }), { expirationTtl: 2592000 });
            return json({
              ok: true, businessId: business.id, reply: handoffReply, media: [],
              notificationSent: notificationResult.ok,
              notificationReason: "resumen_confirmado",
              notificationError: notificationResult.error || null,
              handoffRequired: true, handoffReason: "resumen_confirmado"
            });
          }
        }

        const globalEnabled = await getGlobalAutomationEnabled(env);
        const businessEnabled = await getBusinessAutomationEnabled(env, business);
        // Excepción limitada de pruebas: permite que Dyson Store responda únicamente
        // al número autorizado, incluso con el control global pausado. El negocio
        // debe seguir habilitado y el webhook aplica la misma lista blanca.
        const allowedDysonTestPhone = normalizeYCloudPhone(env.DYSON_TEST_ALLOWED_PHONE);
        const requestCustomerPhone = normalizeYCloudPhone(body.customerPhone);
        const isAuthorizedDysonTest =
          business.id === "dyson-store" &&
          Boolean(allowedDysonTestPhone) &&
          requestCustomerPhone === allowedDysonTestPhone;
        const automationBlocked =
          !businessEnabled || (!globalEnabled && !isAuthorizedDysonTest);
        if (automationBlocked && body.testMode !== true) {
          return json({
            ok: true,
            blocked: true,
            replied: false,
            reason: !globalEnabled ? "global_automation_paused" : "business_automation_paused",
            businessId: business.id,
            message: "Respuestas automáticas pausadas para este negocio."
          });
        }

        if (!env.GEMINI_API_KEY) {
          return json({ ok: false, error: "Falta configurar la clave GEMINI_API_KEY en Cloudflare." }, 503);
        }

        const customerImage = body.image && typeof body.image.data === "string" ? body.image : null;
        if (customerImage && (!/^image\/(jpeg|png|webp|heic|heif)$/.test(customerImage.mimeType || "") || customerImage.data.length > 8 * 1024 * 1024)) {
          return json({ ok: false, error: "La imagen no es válida o supera el límite de tamaño." }, 400);
        }
        const visionReferenceParts = business.id === "dyson-store" && customerImage ? await loadDysonVisionReferenceParts() : [];
        const authoritativeDysonCatalog = business.id === "dyson-store" ? await loadDysonCatalogPrompt() : "";
        const geminiModel = "gemini-3.5-flash-lite";
        const geminiResponse = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/" + geminiModel + ":generateContent",
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
              "x-goog-api-key": env.GEMINI_API_KEY
            },
            body: JSON.stringify({
              system_instruction: { parts: [{ text: buildSystemPrompt(business) + (business.id === "dyson-store" ? "\n\nCATÁLOGO OFICIAL Y PRIORITARIO DE DYSON STORE:\n" + authoritativeDysonCatalog + "\nREGLA OBLIGATORIA: si el cliente menciona uno de estos productos, usa exactamente su nombre y precio de esta lista. Este catálogo prevalece sobre cualquier precio o nombre contradictorio que aparezca en otra parte del contexto. Nunca inventes ni sustituyas el precio. Los tres productos prioritarios de Dyson Store son: pelador eléctrico S/39.00, aire acondicionado y calefactor 2 en 1 S/139.00 y ahuyentador de mosquitos 2 en 1 S/49.00. Dales prioridad al identificar productos y al recomendar opciones cuando encajen con lo que pide el cliente, pero no los ofrezcas si no son pertinentes. IMPORTANTE: «pelador eléctrico» es el producto de S/39.00. «Pelador de fruta» o «pelador» sin la palabra eléctrico puede referirse a otro artículo del catálogo de S/22.00; nunca confundas ambos ni cambies el precio. Si el cliente solo dice «pelador» y no hay contexto suficiente para distinguirlos, pregunta si se refiere al eléctrico de S/39.00 o al pelador de fruta de S/22.00." : "") + adReferralPrompt + (business.id === "dyson-store" && persistentMemory ? "\n\nESTADO ESTRUCTURADO DE LA VENTA:\n" + JSON.stringify({ stage: persistentMemory.stage, updatedAt: persistentMemory.updatedAt, policy: persistentMemory.policy }) : "") + (business.id === "dyson-store" && savedConversationState?.summaryAwaitingConfirmation ? "\n\nRESUMEN PENDIENTE DE CONFIRMACIÓN:\n" + String(savedConversationState.pendingSummary || "") + "\nEl cliente aún no ha confirmado. Atiende correcciones o dudas, actualiza el resumen y solicita confirmación. No transfieras todavía." : "") }] },
              contents: [
                ...(business.id === "dyson-store" ? persistentHistory : sanitizeDysonHistory(body.history || []).slice(-12))
                  .map(item => ({ role: item.role, parts: [{ text: item.text.slice(0, 2000) }] })),
                ...(business.id === "dyson-store" ? [] : [{ role: "user", parts: [{ text: message }] }])
              ].map((item, index, all) => {
                if (!customerImage || item.role !== "user" || index !== all.length - 1) return item;
                return { ...item, parts: [
                  ...item.parts,
                  ...visionReferenceParts,
                  { text: "FOTOGRAFÍA DEL CLIENTE: identifica si coincide con alguna referencia del catálogo. Compara detalles visuales. Si no coincide claramente, no adivines. Usa únicamente el nombre, precio y descripción incluidos en el catálogo." },
                  { inline_data: { mime_type: customerImage.mimeType, data: customerImage.data } }
                ] };
              }),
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
        reply = cleanWhatsAppText(reply);

        let media = getMediaForMessage(message, business, body.history || []);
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

        // Detecta si seguimos esperando la ubicación, aunque el cliente haga
        // otra consulta antes de enviarla. No se notifica por preguntas o consultas.
        const conversationHistory = Array.isArray(body.history) ? body.history : [];
        const locationRequestIndex = conversationHistory.reduce((found, item, index) => {
          if (item && ["model", "assistant"].includes(item.role) &&
              typeof item.text === "string" &&
              /ubicaci[oó]n|direcci[oó]n|d[oó]nde\s+(?:se\s+)?encuentra|destino|departamento|agencia de shalom|shalom/i.test(item.text)) {
            return index;
          }
          return found;
        }, -1);
        const textLooksLikePlace = (value) => {
          const normalized = String(value || "").normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
          if (!normalized || normalized.length < 4) return false;
          // Una pregunta, saludo o consulta comercial no debe disparar la alerta.
          if (/[?¿]/.test(normalized) ||
              /^(hola|buenas|gracias|ok|okay|una consulta|tengo una duda)\b/.test(normalized) ||
              /\b(cuanto|cu[aá]nto|que|qué|cual|cu[aá]l|como|c[oó]mo|tienen|tienes|hay|aceptan|ofrecen|precio|carta|menu|men[uú]|sabor|promo|promocion|promoci[oó]n)\b/.test(normalized)) {
            return false;
          }
          // Acepta direcciones con números y nombres de urbanizaciones,
          // asociaciones, barrios, avenidas, referencias y distritos.
          return /\d/.test(normalized) ||
            /\b(avenida|av\.?|calle|jir[oó]n|jr\.?|pasaje|urbanizaci[oó]n|urb\.?|asociaci[oó]n|asoc\.?|cooperativa|sector|etapa|manzana|mz\.?|lote|lt\.?|referencia|frente a|al costado de|san juan|sjm|vmt|villa mar[ií]a|villa el salvador|ves|chorrillos|surco|barranco|pachac[aú]mac|lurin|lur[ií]n|valle hermoso|las gardenias|las delicias|maria auxiliadora|m[aá]rquez|pamplona|ciudad de dios)\b/.test(normalized);
        };
        const locationWasRequested = locationRequestIndex >= 0;
        const messagesAfterRequest = locationWasRequested ? conversationHistory.slice(locationRequestIndex + 1) : [];
        let locationAlreadyProvided = false;
        if (locationWasRequested) {
          for (const item of messagesAfterRequest) {
            if (item && item.role === "user" &&
                (textLooksLikePlace(item.text) || await classifyDeliveryLocationMessage(item.text, env.GEMINI_API_KEY))) {
              locationAlreadyProvided = true;
              break;
            }
          }
        }
        const locationLooksProvided = textLooksLikePlace(message) ||
          (locationWasRequested && await classifyDeliveryLocationMessage(message, env.GEMINI_API_KEY));
        const isAdvisorRequest = /\b(hablar con (?:un|una) (?:asesor|persona|humano|vendedor)|quiero (?:hablar|comunicarme) con (?:un|una) (?:asesor|persona|humano|vendedor)|(?:necesito|quiero) (?:un|una) asesor|asesor(?:a)?(?:\s+(?:humano|personal))?|atenci[oó]n personalizada|representante|persona real|agente humano|me atiende alguien|puedo hablar con alguien|comunicarme con alguien)\b/i.test(message);
        const handoffText = String(message || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        const handoffReplyText = String(reply || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        const replySignalsUncertainty = /no tengo (?:esa )?informacion|no cuento con (?:esa )?informacion|no puedo confirmar|no aparece en (?:el )?catalogo|no esta (?:incluido|disponible) en (?:el )?catalogo|debo consultarlo con (?:el )?equipo|necesito consultar|no puedo gestionar|no puedo procesar|no tengo acceso a esa informacion/i.test(handoffReplyText);
        const unsupportedOrderRequest = /pedido personalizado|pedido especial|pedido fuera de|fuera del catalogo|producto que no aparece|no esta en el catalogo|pedido a medida|pedido corporativo|pedido al por mayor|al por mayor|modificar mi pedido|cambiar mi pedido|pedido para (?:un )?evento/i.test(handoffText);
        const needsHumanHandoff = isAdvisorRequest || replySignalsUncertainty || unsupportedOrderRequest;
        const paymentText = message.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        const isPaymentReported = /\b(ya\s+(?:te\s+)?(?:pague|realice|hice|deposite|transferi|envie|mande)(?:\s+(?:el\s+)?(?:adelanto|pago|abono|deposito|transferencia))?|acabo de (?:pagar|hacer el adelanto|realizar el pago)|(?:realice|hice|deposite|transferi) el (?:adelanto|pago|abono)|(?:adelanto|pago|abono) (?:realizado|hecho|enviado)|te envie (?:el )?(?:voucher|v[o]ucher|comprobante)|adjunto (?:el )?(?:voucher|comprobante)|aqui esta (?:el )?(?:voucher|comprobante)|yape\s*[:\-]?\s*15|transferencia (?:realizada|hecha|enviada))\b/.test(paymentText);
        // Al reportar el adelanto, Gemini prepara el resumen para que el cliente lo confirme.
        if (business.id === "dyson-store" && isPaymentReported) media = [];
        const locationNotificationNeeded = locationWasRequested && !locationAlreadyProvided && locationLooksProvided;
        // Dyson avisa al personal cuando el cliente reporta el adelanto; Suu Sushi conserva su alerta por ubicación.
        // Dyson Store notifica únicamente cuando el cliente reporta que realizó el adelanto.
        // El tópico predeterminado también se usa en el envío, no solo en el campo visual del panel.
        const notificationReason = business.id === "dyson-store"
          ? (needsHumanHandoff ? "asesor" : null)
          : (needsHumanHandoff ? "asesor" : (locationNotificationNeeded ? "ubicacion" : null));
        const notificationTopic = business.notificationTopic ||
          (business.id === "dyson-store" ? "dyson-alert-7k9p2x-m4v8q6-t3n5" : "");
        let notificationSent = null;
        let notificationError = null;
        // Las alertas NTFY también se envían desde el laboratorio de pruebas.
        // testMode solo evita respuestas de WhatsApp; no debe silenciar avisos internos.
        if (notificationReason) {
          const notificationResult = await sendBusinessAttentionNotification(
            notificationTopic,
            business.name,
            notificationReason === "asesor"
              ? "Cliente: " + (normalizeYCloudPhone(body.customerPhone) || "número no disponible") + "\nMotivo: solicitó atención humana."
              : "",
            notificationReason
          );
          notificationSent = notificationResult.ok;
          notificationError = notificationResult.error || null;
        }

        if (needsHumanHandoff) {
          reply = "Para ayudarte correctamente, voy a derivar tu consulta con nuestro personal. En breve te atenderán por este medio. 💜";
          media = [];
        }

        if (business.id === "dyson-store" && memoryKey) {
          const completedHistory = [...persistentHistory, { role: "model", text: reply }].slice(-20);
          const memory = buildDysonOrderMemory(completedHistory);
          const awaitingSummaryConfirmation = isPaymentReported || savedConversationState?.summaryAwaitingConfirmation === true;
          const pendingSummary = isPaymentReported
            ? reply
            : (savedConversationState?.summaryAwaitingConfirmation && /confirmas|resumen del pedido/i.test(reply)
              ? reply
              : (savedConversationState?.pendingSummary || null));
          const conversationState = {
            businessId: business.id,
            history: completedHistory,
            memory,
            summaryAwaitingConfirmation: awaitingSummaryConfirmation,
            pendingSummary,
            handoffRequired: needsHumanHandoff || savedConversationState?.handoffRequired === true,
            handoffAt: needsHumanHandoff
              ? new Date().toISOString()
              : (savedConversationState?.handoffAt || null),
            handoffReason: needsHumanHandoff
              ? (isAdvisorRequest ? "solicitud_asesor" : "consulta_requiere_personal")
              : (savedConversationState?.handoffReason || null)
          };
          await env.BUSINESSES_KV.put(memoryKey, JSON.stringify(conversationState), { expirationTtl: 2592000 });
        }

        return json({
          ok: true,
          businessId: business.id,
          reply,
          media,
          notificationSent,
          notificationReason,
          notificationError,
          handoffRequired: needsHumanHandoff,
          handoffReason: needsHumanHandoff
            ? (isAdvisorRequest ? "solicitud_asesor" : "consulta_requiere_personal")
            : null
        });
  } catch {
    return json({ ok: false, error: "No se pudo procesar el mensaje. Intenta nuevamente." }, 400);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders() });
    }

    // Receptor seguro de eventos YCloud. Guarda el evento antes de responder 2xx.
    if (url.pathname === "/webhook/ycloud" && request.method === "GET") {
      return new Response("YCloud webhook endpoint activo.", {
        status: 200,
        headers: { "content-type": "text/plain; charset=UTF-8" }
      });
    }

    if (url.pathname === "/webhook/ycloud" && request.method === "POST") {
      if (!env.YCLOUD_WEBHOOK_SECRET) {
        console.error("Falta configurar YCLOUD_WEBHOOK_SECRET.");
        return new Response("Webhook secret no configurado.", { status: 503 });
      }
      try {
        const rawBody = new Uint8Array(await request.arrayBuffer());
        if (rawBody.length === 0 || rawBody.length > 1024 * 1024) {
          return new Response("Cuerpo vacío o demasiado grande.", { status: 413 });
        }
        const validSignature = await verifyYCloudSignature(rawBody, request.headers.get("YCloud-Signature"), env.YCLOUD_WEBHOOK_SECRET);
        if (!validSignature) return new Response("Firma no válida.", { status: 401 });

        let event;
        try {
          event = JSON.parse(new TextDecoder().decode(rawBody));
        } catch {
          return new Response("JSON no válido.", { status: 400 });
        }
        if (!event || typeof event.id !== "string" || typeof event.type !== "string") {
          return new Response("Evento incompleto.", { status: 400 });
        }
        if (!env.BUSINESSES_KV) return new Response("Almacenamiento no disponible.", { status: 503 });

        const eventKey = "ycloud:event:" + event.id;
        const existing = await env.BUSINESSES_KV.get(eventKey);
        if (!existing) {
          if (event.type === "whatsapp.smb.message.echoes") {
            const sentMessage = event.whatsappMessage;
            const isDysonBusinessNumber =
              sentMessage &&
              String(sentMessage.wabaId || "") === "2604431649987626" &&
              normalizeYCloudPhone(sentMessage.from) === "51916449991";
            const customerPhone = normalizeYCloudPhone(sentMessage?.to);
            if (isDysonBusinessNumber && customerPhone) {
              const conversationKey = "dyson:conversation:" + customerPhone;
              const previousState = await env.BUSINESSES_KV.get(conversationKey, "json") || {};
              await env.BUSINESSES_KV.put(conversationKey, JSON.stringify({
                ...previousState,
                businessId: "dyson-store",
                handoffRequired: true,
                handoffAt: new Date().toISOString(),
                handoffReason: "respuesta_personal_whatsapp",
                handoffSource: "whatsapp_business_app"
              }), { expirationTtl: 2592000 });
              console.log("Dyson Store: pausa humana activada por mensaje enviado desde WhatsApp Business. Cliente:", customerPhone);
            }
          }

          const routing = event.type === "whatsapp.inbound_message.received"
            ? await identifyYCloudBusiness(env, event)
            : null;
          await env.BUSINESSES_KV.put(eventKey, JSON.stringify({
            id: event.id,
            type: event.type,
            receivedAt: new Date().toISOString(),
            businessId: routing?.businessId || null,
            businessName: routing?.businessName || null,
            routingStatus: routing ? "matched" : (event.type === "whatsapp.inbound_message.received" ? "unmatched" : "not_applicable"),
            inbound: routing,
            payload: event
          }), { expirationTtl: 604800 });
          if (routing) {
            // Conserva el último anuncio asociado al cliente para usarlo como contexto
            // en las siguientes consultas de Gemini, aunque los mensajes posteriores
            // ya no incluyan la referencia publicitaria.
            if (routing.businessId === "dyson-store" && routing.referral && routing.customerPhone) {
              const customerKey = normalizeYCloudPhone(routing.customerPhone);
              if (customerKey) {
                const previousAdContext = await env.BUSINESSES_KV.get("dyson:ad-context:" + customerKey, "json");
                const previousReferral = previousAdContext?.referral || {};
                const sameAd = Boolean(
                  (routing.referral.source_id && previousReferral.source_id &&
                    routing.referral.source_id === previousReferral.source_id) ||
                  (!routing.referral.source_id && !previousReferral.source_id &&
                    routing.referral.source_url && previousReferral.source_url &&
                    routing.referral.source_url === previousReferral.source_url)
                );
                const currentMessage = String(routing.messageText || "").trim().slice(0, 1000);
                // Para el mismo anuncio, conserva el primer mensaje asociado que llegó con la referencia.
                // Si ese evento no traía texto, permite completar el contexto con uno posterior.
                const entryMessage = sameAd
                  ? (String(previousAdContext?.entryMessage || "").trim() || currentMessage)
                  : currentMessage;
                await env.BUSINESSES_KV.put(
                  "dyson:ad-context:" + customerKey,
                  JSON.stringify({
                    businessId: routing.businessId,
                    customerPhone: customerKey,
                    referral: routing.referral,
                    entryMessage,
                    capturedAt: sameAd && previousAdContext?.capturedAt
                      ? previousAdContext.capturedAt
                      : new Date().toISOString(),
                    lastSeenAt: new Date().toISOString()
                  }),
                  { expirationTtl: 2592000 }
                );
              }
            }
            // Respaldo de notificación en el webhook real: la memoria de producción
            // usa el teléfono normalizado, igual que este evento entrante.
            // Solo alerta cuando existe un resumen pendiente y el cliente lo confirma.
            if (routing.businessId === "dyson-store" && routing.messageType === "text" && routing.customerPhone) {
              const customerKey = normalizeYCloudPhone(routing.customerPhone);
              if (customerKey) {
                const conversationKey = "dyson:conversation:" + customerKey;
                const conversationState = await env.BUSINESSES_KV.get(conversationKey, "json");
                if (conversationState?.summaryAwaitingConfirmation === true &&
                    !conversationState.confirmationNotificationSentAt &&
                    conversationState.handoffRequired !== true) {
                  const intent = await classifyDysonSummaryResponse(
                    routing.messageText, conversationState, env.GEMINI_API_KEY
                  );
                  console.log("Intención de confirmación Dyson:", intent);
                  if (intent === "CONFIRMADO") {
                    const business = await env.BUSINESSES_KV.get("business:dyson-store", "json");
                    const notificationResult = await sendBusinessAttentionNotification(
                      business?.notificationTopic || "dyson-alert-7k9p2x-m4v8q6-t3n5",
                      business?.name || "Dyson Store",
                      String(conversationState.pendingSummary || "El cliente confirmó los datos de su pedido.")
                    );
                    await env.BUSINESSES_KV.put(conversationKey, JSON.stringify({
                      ...conversationState,
                      confirmationNotificationSentAt: notificationResult.ok ? new Date().toISOString() : null,
                      confirmationNotificationError: notificationResult.error || null
                    }), { expirationTtl: 2592000 });
                    console.log("NTFY confirmación Dyson:", notificationResult.ok ? "enviada" : "falló",
                      notificationResult.error || "");
                  }
                }
              }
            }
            // Respuesta real de Dyson Store: el webhook reutiliza el mismo motor
            // de conversación, memoria y reglas del endpoint /chat.
            if (routing.businessId === "dyson-store" &&
                routing.messageType === "text" && routing.messageText) {
              const chatResponse = await processChatRequest(env, {
                businessId: "dyson-store",
                customerPhone: routing.customerPhone,
                message: routing.messageText,
                testMode: false
              });
              const chatResult = await chatResponse.json().catch(() => ({}));
              if (!chatResponse.ok || !chatResult.ok) {
                console.error("Dyson Store: Gemini no pudo procesar el mensaje entrante:",
                  chatResult.error || chatResponse.status);
              } else if (chatResult.blocked) {
                console.log("Dyson Store: respuesta automática omitida:", chatResult.reason || "blocked");
              } else if (chatResult.reply) {
                const sendResult = await sendYCloudTextMessage(
                  env,
                  routing.businessPhone,
                  routing.customerPhone,
                  chatResult.reply,
                  "dyson-" + event.id
                );
                const savedEvent = await env.BUSINESSES_KV.get(eventKey, "json");
                if (savedEvent) {
                  await env.BUSINESSES_KV.put(eventKey, JSON.stringify({
                    ...savedEvent,
                    automationStatus: sendResult.ok ? "sent" : "send_failed",
                    automationReply: chatResult.reply,
                    ycloudMessageId: sendResult.messageId || null,
                    automationError: sendResult.error || null,
                    automationProcessedAt: new Date().toISOString()
                  }), { expirationTtl: 604800 });
                }
                if (sendResult.ok) {
                  console.log("Dyson Store: respuesta enviada por YCloud:",
                    sendResult.messageId || sendResult.status);
                } else {
                  console.error("Dyson Store: no se pudo enviar la respuesta:", sendResult.error);
                  return new Response("No se pudo enviar la respuesta.", { status: 503 });
                }
              }
            }
            console.log("YCloud mensaje identificado:", routing.businessName,
              "cliente:", routing.customerPhone, "tipo:", routing.messageType);
          } else if (event.type === "whatsapp.inbound_message.received") {
            console.warn("YCloud mensaje recibido sin negocio coincidente:", event.id);
          }
        } else {
          // Si YCloud reintenta un evento cuyo envío falló, reenvía la respuesta ya
          // generada sin volver a ejecutar Gemini ni duplicar el mensaje en la memoria.
          const previousEvent = JSON.parse(existing);
          if (previousEvent?.automationStatus === "send_failed" &&
              previousEvent.automationReply && previousEvent.inbound?.businessId === "dyson-store") {
            const retryResult = await sendYCloudTextMessage(
              env,
              previousEvent.inbound.businessPhone,
              previousEvent.inbound.customerPhone,
              previousEvent.automationReply,
              "dyson-" + event.id
            );
            await env.BUSINESSES_KV.put(eventKey, JSON.stringify({
              ...previousEvent,
              automationStatus: retryResult.ok ? "sent" : "send_failed",
              ycloudMessageId: retryResult.messageId || null,
              automationError: retryResult.error || null,
              automationRetriedAt: new Date().toISOString()
            }), { expirationTtl: 604800 });
            if (!retryResult.ok) {
              console.error("Dyson Store: reintento de envío fallido:", retryResult.error);
              return new Response("No se pudo enviar la respuesta.", { status: 503 });
            }
          }
        }
        console.log("YCloud webhook recibido:", event.type, "evento:", event.id);
        return new Response(null, { status: 204 });
      } catch (error) {
        console.error("Error al recibir webhook YCloud:", error && error.message ? error.message : String(error));
        return new Response("No se pudo guardar el evento.", { status: 503 });
      }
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

        if (url.pathname === "/api/ycloud/events" && request.method === "GET") {
          const listed = await env.BUSINESSES_KV.list({ prefix: "ycloud:event:", limit: 1000 });
          const events = [];
          for (const key of listed.keys || []) {
            const stored = await env.BUSINESSES_KV.get(key.name, "json");
            if (!stored) continue;
            events.push({
              id: stored.id,
              type: stored.type,
              receivedAt: stored.receivedAt,
              businessId: stored.businessId,
              businessName: stored.businessName,
              routingStatus: stored.routingStatus,
              inbound: stored.inbound ? {
                customerPhone: stored.inbound.customerPhone,
                customerName: stored.inbound.customerName,
                businessPhone: stored.inbound.businessPhone,
                messageType: stored.inbound.messageType,
                messageText: stored.inbound.messageText,
                referral: stored.inbound.referral || null
              } : null
            });
          }
          events.sort((a, b) => String(b.receivedAt).localeCompare(String(a.receivedAt)));
          return json({ ok: true, events, count: events.length });
        }

        if (url.pathname === "/api/automation/diagnostics" && request.method === "GET") {
          const globalEnabled = await getGlobalAutomationEnabled(env);
          const businesses = [];
          for (const id of ids) {
            const business = await env.BUSINESSES_KV.get("business:" + id, "json");
            if (!business) continue;
            const businessEnabled = await getBusinessAutomationEnabled(env, business);
            businesses.push({
              id,
              name: business.name,
              enabled: businessEnabled,
              wouldRespond: shouldAutomationRespond(globalEnabled, businessEnabled)
            });
          }
          const scenarios = [
            { global: true, business: true, expected: true },
            { global: true, business: false, expected: false },
            { global: false, business: true, expected: false },
            { global: false, business: false, expected: false }
          ].map((item) => ({
            globalEnabled: item.global,
            businessEnabled: item.business,
            expected: item.expected,
            actual: shouldAutomationRespond(item.global, item.business),
            passed: shouldAutomationRespond(item.global, item.business) === item.expected
          }));
          return json({
            ok: true,
            current: { globalEnabled, businesses },
            scenarios,
            allPassed: scenarios.every(item => item.passed)
          });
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
      let body;
      try { body = await request.json(); }
      catch { return json({ ok: false, error: "Envía un JSON válido." }, 400); }
      return await processChatRequest(env, body);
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
:root{color-scheme:dark;--line:#252d39;--text:#f4f6fa;--muted:#98a3b3}
*{box-sizing:border-box}body{margin:0;padding:36px 22px 60px;background:radial-gradient(ellipse at 50% -20%,#202a39 0%,#0b0e13 48%,#080a0e 100%);color:var(--text);font:14px Inter,system-ui,-apple-system,"Segoe UI",sans-serif;min-height:100vh}main{max-width:1120px;margin:0 auto;padding:0}
.topbar{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-bottom:28px}.brand{display:flex;align-items:center;gap:13px}.brand-mark{width:42px;height:42px;border-radius:13px;background:#f4f6fa;color:#080a0e;display:grid;place-items:center;font-weight:900;font-size:19px}.eyebrow{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#8793a5;font-weight:700}.brand-name{font-size:16px;font-weight:750;letter-spacing:.5px}.top-status{border:1px solid #234b3d;background:#10251e;color:#83e0b5;padding:8px 12px;border-radius:999px;font-size:12px;font-weight:650}
.hero{margin-bottom:24px}.hero h1{font-size:clamp(25px,4vw,34px);letter-spacing:-1.2px;margin:0 0 8px;color:#fff}.hero p{margin:0;color:var(--muted);font-size:14px}.section{background:linear-gradient(145deg,#141922,#10141b);border:1px solid var(--line);border-radius:18px;padding:22px;margin:18px 0;box-shadow:0 18px 55px #0005}.section-head{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-bottom:18px}.section h2{font-size:15px;margin:0;color:#f5f7fb}.section-sub{font-size:12px;color:var(--muted);margin:5px 0 0}
.admin-access{display:flex;gap:10px;align-items:center;max-width:600px}input,select,textarea{width:100%;padding:12px 14px;border:1px solid #303a49;border-radius:10px;background:#0b0f15;color:var(--text);font:inherit;outline:none;transition:border-color .15s,box-shadow .15s}input:focus,select:focus,textarea:focus{border-color:#a9c9f3;box-shadow:0 0 0 3px #9fc7ff18}input::placeholder,textarea::placeholder{color:#687486}label{display:block;font-size:12px;font-weight:650;color:#cbd3df;margin:14px 0 7px}
button{border:1px solid #f4f6fa;background:#f4f6fa;color:#090c11;border-radius:10px;padding:11px 16px;font:650 13px system-ui,sans-serif;cursor:pointer;transition:transform .15s,background .15s,opacity .15s}button:hover{transform:translateY(-1px);background:#dce6f4}button:disabled{opacity:.5;cursor:wait;transform:none}#adminLogin{white-space:nowrap}#adminStatus{color:var(--muted);font-size:12px;margin:12px 0 0}#adminPanel[hidden]{display:none}
.control-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:16px 0}.control-card{border:1px solid var(--line);background:#0d1219;border-radius:14px;padding:16px}.control-card strong{font-size:13px}.control-card small,small{display:block;color:var(--muted);font-size:11px;line-height:1.55;margin-top:7px}.switch-line{display:flex;align-items:center;gap:11px;margin:13px 0 5px}input[type=checkbox]{appearance:none;width:38px;height:22px;flex:0 0 38px;padding:0;border:1px solid #4b5666;border-radius:99px;background:#303946;cursor:pointer;position:relative;transition:.2s}input[type=checkbox]:before{content:"";position:absolute;width:16px;height:16px;left:2px;top:2px;border-radius:50%;background:#e6eaf0;transition:.2s}input[type=checkbox]:checked{background:#176b4d;border-color:#36c98f}input[type=checkbox]:checked:before{transform:translateX(16px);background:#fff}#globalAutomationLabel,#businessAutomationLabel{font-size:12px;color:#e5eaf2}
#runAutomationDiagnostics{margin-top:14px;background:#1b2735;border:1px solid #344458;color:#e7eef9}#automationDiagnosticsResult{white-space:pre-wrap;font:12px/1.6 ui-monospace,monospace;background:#090d13;color:#cbd7e8;border:1px solid var(--line);padding:13px;border-radius:10px;overflow:auto;margin:12px 0 0}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.full{grid-column:1/-1}#newBusiness,#reset{background:#202936;border:1px solid #364253;color:#e8edf5}#saveBusiness{margin-top:16px}#saveStatus{color:#9be2bd!important}
#form{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center}#form label{grid-column:1/-1;margin-bottom:0}#chatBusiness,#customerPhone{grid-column:1/-1}#form button{margin:0;white-space:nowrap}#message{min-width:0}.conversation{background:#0a0e14;border:1px solid var(--line);padding:16px;border-radius:14px;min-height:100px;max-height:620px;overflow:auto;color:var(--text)}.message{margin:0 0 14px;padding:14px;background:#151b24;border:1px solid #252e3a;border-radius:12px;overflow-wrap:anywhere}.message strong{display:block;color:#b7d2f4;font-size:11px;letter-spacing:.4px;margin-bottom:7px}.message p{margin:0;white-space:pre-wrap;line-height:1.55}.media-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;margin-top:12px}.media-grid img{width:100%;height:auto;display:block;border-radius:9px;border:1px solid #303a49}.media-grid figure{margin:0}.media-grid figcaption{font-size:11px;color:#aab6c6;margin-top:5px}.conversation-title{font-size:14px;margin:0 0 12px}
@media(max-width:700px){body{padding:22px 14px 40px}.section{padding:16px}.control-grid,.form-grid{grid-template-columns:1fr}.full{grid-column:auto}.topbar{align-items:flex-start}.admin-access{flex-direction:column;align-items:stretch}.admin-access button{width:100%}#form{grid-template-columns:1fr 1fr}#message{grid-column:1/-1}#send,#reset{width:100%}}
</style>
</head>
<body>
<main><header class="topbar"><div class="brand"><div class="brand-mark">M</div><div><div class="brand-name">MULTIBOT</div><div class="eyebrow">Business automation suite</div></div></div><div class="top-status">● MOTOR DISPONIBLE</div></header>
<section class="hero"><div class="eyebrow">CENTRO DE OPERACIONES</div><h1>Panel de control</h1><p>Administra tus negocios, automatizaciones y pruebas desde un solo lugar.</p></section>
<section class="section"><div class="section-head"><div><h2>Acceso administrativo</h2><p class="section-sub">Ingresa para gestionar la configuración de tus negocios.</p></div></div><div class="admin-access"><input id="adminPassword" type="password" placeholder="Contraseña de administrador" autocomplete="current-password"><button id="adminLogin" type="button">Entrar al panel</button></div><p id="adminStatus">El panel está protegido. La contraseña no se guarda en el navegador.</p>
<div id="adminPanel" hidden><div class="section-head" style="margin-top:26px"><div><h2>Automatizaciones</h2><p class="section-sub">Control global y controles independientes por negocio.</p></div></div>
<div class="control-grid"><section class="control-card"><strong>Control general del sistema</strong><label class="switch-line"><input id="globalAutomationToggle" type="checkbox"><span id="globalAutomationLabel">Cargando estado...</span></label><small>Al pausarlo, se detienen las respuestas automáticas de todos los negocios.</small></section><section class="control-card"><strong>Control del negocio seleccionado</strong><label class="switch-line"><input id="businessAutomationToggle" type="checkbox"><span id="businessAutomationLabel">Selecciona un negocio</span></label><small>Este control afecta únicamente al negocio seleccionado.</small></section></div>
<p id="automationStatus" role="status" class="section-sub"></p><button id="runAutomationDiagnostics" type="button">Ejecutar diagnóstico de interruptores</button><pre id="automationDiagnosticsResult" role="status">Aún no se ha ejecutado la prueba.</pre><div class="section-head" style="margin-top:20px"><div><h2>Recepción de WhatsApp</h2><p class="section-sub">Consulta los últimos eventos recibidos por YCloud y comprueba si se identificaron como Dyson Store.</p></div></div><button id="checkYCloudEvents" type="button">Comprobar mensajes recibidos</button><pre id="ycloudEventsResult" role="status">Aún no se ha consultado la recepción.</pre>
<div class="section-head" style="margin-top:28px"><div><h2>Configuración de negocios</h2><p class="section-sub">Información, catálogo, recursos y conexión de cada empresa.</p></div></div><label for="businessList">Negocio seleccionado</label><select id="businessList"></select><button id="newBusiness" type="button">+ Crear negocio</button>
<div class="form-grid"><div><label for="businessId">ID del negocio</label><input id="businessId" placeholder="mi-negocio"></div><div><label for="businessName">Nombre</label><input id="businessName" placeholder="Nombre del negocio"></div><div><label for="businessType">Tipo de negocio</label><input id="businessType" placeholder="Ej.: tienda de tecnología"></div><div><label for="businessNotificationTopic">Tópico ntfy (opcional)</label><input id="businessNotificationTopic" placeholder="nombre-unico-del-negocio"></div>
<div class="full"><label for="businessPhoneNumberId">Phone Number ID de YCloud</label><input id="businessPhoneNumberId" placeholder="Se añadirá después de conectar YCloud"><small>Identificador del número empresarial, no el número del cliente.</small></div><div class="full"><label for="businessKnowledge">Información y reglas del negocio</label><textarea id="businessKnowledge" rows="7"></textarea></div><div class="full"><label for="businessCatalog">Catálogo de productos y precios (opcional)</label><textarea id="businessCatalog" rows="8" placeholder="Producto — Categoría — Precio&#10;Ej.: Olla arrocera — Hogar — S/79"></textarea><small>Un producto por línea. Máximo 60 000 caracteres.</small></div><div class="full"><label for="businessMedia">Imágenes (JSON opcional)</label><textarea id="businessMedia" rows="5" placeholder='{"base":"https://.../","files":{"carta1":["Carta","carta.jpg"]}}'></textarea></div></div>
<button id="saveBusiness" type="button">Guardar cambios</button><p id="saveStatus" role="status"></p><small>Los cambios se guardan en Cloudflare KV. El ID de un negocio existente no se puede cambiar.</small></div></section>
<section class="section"><div class="section-head"><div><h2>Laboratorio de conversaciones</h2><p class="section-sub">Prueba las respuestas de Gemini sin enviar mensajes a WhatsApp.</p></div><div class="eyebrow">TEST ENVIRONMENT</div></div><form id="form"><label for="chatBusiness">Probar atención de</label><select id="chatBusiness"></select><input id="customerPhone" placeholder="Teléfono del cliente (opcional, para recuperar su anuncio de Meta)" maxlength="20"><input id="message" placeholder="Escribe un mensaje de prueba..." maxlength="2000"><label for="visionImage" style="display:block;margin:10px 0 6px">Foto del producto (solo Dyson Store)</label><input id="visionImage" type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif"><small id="visionImageStatus">Puedes probar con una foto del producto.</small><button id="send" type="submit">Enviar mensaje</button><button id="reset" type="button">Nueva conversación</button></form><div style="margin-top:24px"><h3 class="conversation-title">Conversación</h3><div id="result" class="conversation">Aquí aparecerá la conversación con Gemini.</div></div><small>Dyson Store: memoria persistente de prueba en Cloudflare KV por conversación (30 días). Las pruebas no envían WhatsApp ni notificaciones. La automatización real sigue pausada.</small></section><footer class="eyebrow" style="text-align:center;margin-top:28px">MULTIBOT · ADMIN CONSOLE</footer></main>
  <script>
    const form = document.getElementById("form");
    const input = document.getElementById("message");
    const result = document.getElementById("result");
    const send = document.getElementById("send");
    const visionImageInput = document.getElementById("visionImage");
    const visionImageStatus = document.getElementById("visionImageStatus");
    const reset = document.getElementById("reset");
    const chatBusiness = document.getElementById("chatBusiness");
    const history = [];\n    let conversationId = (typeof crypto !== "undefined" && crypto.randomUUID) ? crypto.randomUUID() : ("test-" + Date.now() + "-" + Math.random().toString(36).slice(2));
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
      document.getElementById("businessType").value = b ? b.type : "";
      document.getElementById("businessNotificationTopic").value = b && b.notificationTopic ? b.notificationTopic : (b && b.id === "dyson-store" ? "dyson-alert-7k9p2x-m4v8q6-t3n5" : "");
      document.getElementById("businessPhoneNumberId").value = b && b.whatsappPhoneNumberId ? b.whatsappPhoneNumberId : "";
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
    document.getElementById("runAutomationDiagnostics").addEventListener("click", async event => {
      const button = event.currentTarget;
      const output = document.getElementById("automationDiagnosticsResult");
      button.disabled = true;
      output.textContent = "Ejecutando pruebas...";
      try {
        const data = await adminRequest("/api/automation/diagnostics");
        const lines = [];
        lines.push(data.allPassed ? "PRUEBA DE LÓGICA: CORRECTA" : "PRUEBA DE LÓGICA: ERROR");
        lines.push("");
        lines.push("ESTADO GUARDADO ACTUAL:");
        lines.push("Sistema general: " + (data.current.globalEnabled ? "ACTIVADO" : "PAUSADO"));
        for (const business of data.current.businesses) {
          lines.push("- " + business.name + ": " + (business.enabled ? "ACTIVADO" : "PAUSADO") + " → " + (business.wouldRespond ? "respondería" : "no respondería"));
        }
        lines.push("");
        lines.push("PRUEBAS DE AISLAMIENTO:");
        for (const item of data.scenarios) {
          lines.push((item.passed ? "OK" : "ERROR") + " · General " + (item.globalEnabled ? "ON" : "OFF") + " / Negocio " + (item.businessEnabled ? "ON" : "OFF") + " → " + (item.actual ? "RESPONDE" : "NO RESPONDE"));
        }
        lines.push("");
        lines.push("Estas pruebas no envían mensajes ni consumen Gemini.");
        output.textContent = lines.join("\\n");
      } catch (error) {
        output.textContent = "No se pudo ejecutar la prueba: " + error.message;
      } finally {
        button.disabled = false;
      }
    });

    document.getElementById("checkYCloudEvents").addEventListener("click", async event => {
      const button = event.currentTarget;
      const output = document.getElementById("ycloudEventsResult");
      button.disabled = true;
      output.textContent = "Consultando eventos guardados...";
      try {
        const data = await adminRequest("/api/ycloud/events");
        if (!data.events.length) {
          output.textContent = "Todavía no hay eventos guardados. Envía un mensaje de prueba al WhatsApp de Dyson Store y vuelve a consultar.";
          return;
        }
        const lines = ["EVENTOS RECIBIDOS: " + data.count, ""];
        for (const item of data.events.slice(0, 10)) {
          lines.push(item.type + " · " + item.receivedAt);
          if (item.routingStatus === "matched") {
            lines.push("IDENTIFICADO: " + item.businessName + " (" + item.businessId + ")");
            lines.push("Cliente: " + (item.inbound?.customerPhone || "No disponible"));
            lines.push("Mensaje: " + (item.inbound?.messageText || "[" + (item.inbound?.messageType || "sin texto") + "]"));
            if (item.inbound?.referral) {
              const ad = item.inbound.referral;
              lines.push("ORIGEN: anuncio de Meta / referencia publicitaria detectada");
              if (ad.headline) lines.push("Título del anuncio: " + ad.headline);
              if (ad.body) lines.push("Texto del anuncio: " + ad.body);
              if (ad.source_id) lines.push("ID del anuncio: " + ad.source_id);
              if (ad.source_url) lines.push("Enlace del anuncio: " + ad.source_url);
              if (ad.media_type) lines.push("Medio del anuncio: " + ad.media_type);
            } else {
              lines.push("ORIGEN: no llegó referencia publicitaria en este evento.");
            }
          } else if (item.routingStatus === "unmatched") {
            lines.push("SIN COINCIDENCIA: revisa WABA ID y número empresarial.");
          } else {
            lines.push("Evento recibido; no es un mensaje entrante.");
          }
          lines.push("");
        }
        lines.push("Esta consulta no genera respuestas de WhatsApp ni llama a Gemini.");
        output.textContent = lines.join("\\n");
      } catch (error) {
        output.textContent = "No se pudo consultar: " + error.message;
      } finally {
        button.disabled = false;
      }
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
      conversationId = (typeof crypto !== "undefined" && crypto.randomUUID) ? crypto.randomUUID() : ("test-" + Date.now() + "-" + Math.random().toString(36).slice(2));
      showConversation();
      input.focus();
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const selectedImage = visionImageInput.files && visionImageInput.files[0];
      let imagePayload = null;
      if (selectedImage) {
        if (selectedImage.size > 6 * 1024 * 1024) { visionImageStatus.textContent = "La imagen supera 6 MB. Elige una más ligera."; return; }
        if (!["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"].includes(selectedImage.type)) { visionImageStatus.textContent = "Formato no compatible. Usa JPG, PNG o WEBP."; return; }
        imagePayload = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve({ mimeType: selectedImage.type, data: String(reader.result).split(",")[1] || "" });
          reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
          reader.readAsDataURL(selectedImage);
        });
      }
      const message = input.value.trim() || (imagePayload ? "Identifica el producto de esta fotografía y dime qué información tenemos en el catálogo." : "");
      if (!message) return;
      if (chatBusiness.value !== "dyson-store" && imagePayload) { visionImageStatus.textContent = "La identificación visual está disponible solo para Dyson Store."; return; }
      visionImageStatus.textContent = imagePayload ? "Imagen lista para analizar." : "Puedes probar con una foto del producto.";

      history.push({ role: "user", text: message });
      showConversation();
      input.value = "";
      send.disabled = true;
      try {
        const response = await fetch("/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ businessId: chatBusiness.value || "suu-sushi", message, image: imagePayload, customerPhone: document.getElementById("customerPhone").value.trim(), history: history.slice(0, -1), conversationId, testMode: true })
        });
        const data = await response.json();
        if (!response.ok || !data.ok) {
          history.pop();
          showConversation();
          result.textContent += "\\n\\nError: " + (data.error || "No se recibió respuesta.") + (data.detail ? "\\nDetalle técnico: " + data.detail : "");
          return;
        }
        if (data.blocked) {
          history.pop();
          showConversation();
          const blockedLabel = data.reason === "human_handoff"
            ? "ATENCIÓN HUMANA: "
            : "PRUEBA CORRECTA: ";
          result.textContent += "\\n\\n" + blockedLabel + data.message + " (" + data.reason + ")";
          return;
        }
        history.push({ role: "model", text: data.reply, media: Array.isArray(data.media) ? data.media : [] });
        if (selectedImage) { visionImageInput.value = ""; visionImageStatus.textContent = "Análisis completado. Puedes elegir otra imagen."; }
        showConversation();
        if (data.notificationReason) {
          let notificationMessage = "NTFY: notificación omitida (" + data.notificationReason + ").";
          if (data.notificationSent === true) notificationMessage = "NTFY: notificación enviada (" + data.notificationReason + ").";
          if (data.notificationSent === false) notificationMessage = "NTFY: no se pudo enviar (" + data.notificationReason + ").";
          result.textContent += "\\n\\n" + notificationMessage;
          if (data.notificationError) result.textContent += " Detalle: " + data.notificationError;
        }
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