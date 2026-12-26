/* Plan de estudio (copiado de la app Plan TAI) */
const PLAN={
"2026-12-14":[["09:00–14:00","Grimorio I, págs. 1–108: arquitectura de computadores, buses, Von Neumann y Harvard, jerarquía de memorias (RAM, caché, DDR5), procesadores, RAID 0/1/5/6/10 y LVM"],["14:00–15:00","Anki: hardware y almacenamiento"]],
"2026-12-15":[["09:00–14:00","Grimorio I, págs. 109–216: OSI y TCP/IP, direccionamiento IPv4, máscaras y subnetting, IPv6 (FF00::/8 multicast), protocolos de transporte y aplicación"],["14:00–15:00","Anki: redes y subnetting IPv4/IPv6"]],
"2026-12-16":[["09:00–14:00","03_TAI_LEYES, págs. 1–45: Constitución de 1978, Título Preliminar, Título I (derechos y deberes), II (la Corona), III (Cortes Generales) y IV (Gobierno y Administración)"],["14:00–15:00","Anki: Constitución y artículos clave"]],
"2026-12-17":[["09:00–14:00","03_TAI_LEYES, págs. 46–93: Títulos VIII, IX y X de la CE, Ley 39/2015 y Ley 40/2015"],["14:00–15:00","Anki: Leyes 39/2015 y 40/2015"]],
"2026-12-18":[["09:00–12:00","Clase en directo de la academia"],["12:00–13:00","Esquemas de la clase del día"],["13:00–14:00","TREBEP y LOPDGDD (LO 3/2018)"],["14:00–15:00","Anki: EBEP y LOPDGDD"]],
"2026-12-19":[["09:00–13:00","Vídeos: la Constitución como código fuente, supuestos de redes e IPv4, derecho tecnológico"],["13:00–14:00","Taller de comandos: chmod, mkdir, hostname -f, tar, systemctl"],["14:00–15:00","Anki: comandos Linux y redes"]],
"2026-12-21":[["09:00–14:00","02_TAI_INFORMATICA, págs. 1–95: procesos, planificación de CPU (FCFS, SJF, SRTF, Round Robin, prioridades), memoria principal y virtual, EXT4, XFS y NTFS"],["14:00–15:00","Anki: sistemas operativos y algoritmos de CPU"]],
"2026-12-22":[["09:00–14:00","02_TAI_INFORMATICA, págs. 96–190: modelo E-R, reglas de Codd, álgebra relacional, SQL (DDL, DML, DCL, TCL) y normalización de 1FN a 5FN y FNBC"],["14:00–15:00","Anki: bases de datos, SQL y normalización"]],
"2026-12-23":[["09:00–14:00","Grimorio II, bloque 1: Windows Server 2019, AD DS, bosques, dominios, confianzas, OU, GPO, DNS, DHCP y cmdlets de PowerShell"],["14:00–15:00","Anki: Active Directory y PowerShell"]],
"2026-12-24":"Nochebuena","2026-12-25":"Navidad",
"2026-12-26":[["09:00–13:00","Vídeos: AD DS, normalización de BBDD y algoritmos de planificación de CPU"],["13:00–14:00","Taller de comandos: netsh advfirewall, appcmd en IIS 10, repadmin /replsummary"],["14:00–15:00","Anki: comandos Windows y AD DS"]],
"2026-12-28":[["09:00–14:00","Grimorio II, bloque 2 y seguridad: filtrado de paquetes, proxy de aplicación, WAF, NGFW, DMZ, screened subnet, firewall-cmd y rich rules, rp_filter"],["14:00–15:00","Anki: seguridad perimetral y firewalls"]],
"2026-12-29":[["09:00–14:00","ENS (RD 311/2022) y ENI (RD 4/2010): principios, dimensiones de seguridad, categorías del sistema, auditorías y dimensiones de la interoperabilidad"],["14:00–15:00","Anki: ENS y ENI"]],
"2026-12-30":[["09:00–14:00","Herramientas del CCN-CERT: INES, AMPARO, CLARA, LUCIA, microCLAUDIA, CARMEN, REGINA, Vanesa y sondas SAT INET"],["14:00–15:00","Anki: herramientas del CCN-CERT"]],
"2026-12-31":"Nochevieja","2027-01-01":"Año Nuevo",
"2027-01-02":[["09:00–13:00","Vídeos: ENS y ENI, firewalls y herramientas CCN"],["13:00–14:00","Taller de comandos: firewall-cmd --permanent --add-rich-rule, journalctl -u nginx -n 50, sealert"],["14:00–15:00","Anki: herramientas CCN y comandos de seguridad"]],
"2027-01-04":[["09:00–14:00","Big Data, Hadoop y NoSQL: las 5 V, HDFS (NameNode/DataNode), MapReduce, YARN, Spark y NoSQL clave-valor, documental, columnar y grafos (Cypher)"],["14:00–15:00","Anki: Big Data, Hadoop y NoSQL"]],
"2027-01-05":"Víspera de Reyes","2027-01-06":"Día de Reyes",
"2027-01-07":[["09:00–14:00","Reglamento europeo de IA (UE 2024/1689): niveles de riesgo, plazos de 6, 12, 24 y 36 meses, transparencia y gobernanza"],["14:00–15:00","Anki: Reglamento de IA y plazos"]],
"2027-01-08":[["09:00–12:00","Clase en directo de la academia"],["12:00–13:00","Asimilación de la clase"],["13:00–14:00","Métrica v3: PSI, EVS, ASI, DSI, CSI, IAS, MSI e interfaces"],["14:00–15:00","Anki: Métrica v3 y patrones GoF"]],
"2027-01-09":[["09:00–13:00","Vídeos: Big Data y NoSQL, Reglamento de IA y Métrica v3"],["13:00–14:00","Taller de comandos Docker: docker ps -a, docker run, docker exec"],["14:00–15:00","Anki: Docker y Big Data"]],
"2027-01-11":[["09:00–14:00","Patrones de diseño (Singleton, Factory Method, Abstract Factory, Builder, Adapter, Composite, Decorator, Observer, Strategy, Command), Java, Spring Boot, Angular y APIs REST"],["14:00–15:00","Anki: patrones GoF y desarrollo"]],
"2027-01-12":[["09:00–14:00","Consolidación de Grimorio I y II con el supuesto práctico 006"],["14:00–15:00","Anki: repaso global de los Grimorios"]],
"2027-01-13":[["09:00–14:00","Consolidación de normativa: CE, Leyes 39 y 40/2015, ENS, ENI, LOPDGDD y Reglamento de IA"],["14:00–15:00","Anki: normativa y plazos"]],
"2027-01-14":[["09:00–14:00","Simulacro general: 100 preguntas tipo test y corrección razonada de fallos"],["14:00–15:00","Anki: preguntas falladas en el simulacro"]],
"2027-01-15":[["09:00–12:00","Clase en directo de la academia"],["12:00–14:00","Evaluación del avance global y ajuste de métricas de Anki"],["14:00–15:00","Anki final de consolidación"]]
};
const FRASES=["Un día bien hecho vale más que una semana perfecta en la cabeza.", "Lo que repasas hoy es lo que reconocerás en el examen.", "No hace falta tener ganas, basta con empezar a las nueve.", "Cada página que cierras es una pregunta que ya no te pillará.", "Constancia antes que intensidad: hoy suma, aunque sea poco.", "La plaza se gana en días normales como este.", "Si hoy cuesta, haz la primera hora. La segunda viene sola.", "Anki no perdona los días que faltas, pero premia los que vienes.", "Estudiar cansado también cuenta. Rendirse no.", "Hoy no tienes que saberlo todo, solo lo de hoy.", "El temario es largo, pero tú ya vas por delante de ayer.", "Cada tarjeta acertada es un punto que nadie te quitará.", "Respira, abre el PDF y empieza por la primera línea.", "Lo difícil de hoy será lo fácil del simulacro.", "Quien aprueba no es quien más sabe el primer día, sino quien no se baja del plan.", "Piensa en el día que leas tu nombre en la lista. Hoy es uno de los ladrillos.", "Cinco horas bien aprovechadas hoy son cinco preguntas seguras en el examen.", "No compitas con nadie: compite con el que eras ayer a esta hora.", "Los temas que hoy se te atragantan son los que mañana explicarás de memoria.", "Móvil lejos, café cerca y a por el primer bloque.", "La motivación te hace empezar; el hábito te hace terminar. Hoy, hábito.", "Cada día de estudio es un día menos de incertidumbre.", "Un error hoy en Anki es un acierto mañana en el examen.", "No necesitas un día perfecto, necesitas un día hecho.", "Tu yo del día del examen te va a dar las gracias por esta mañana.", "Lo estás haciendo mejor de lo que crees. Sigue.", "Paso a paso, página a página. Así se llega.", "Si ayer fue regular, hoy es la oportunidad de que la media suba.", "Concentración de ahora, tranquilidad de después.", "Estás construyendo tu plaza. Hoy toca poner otra pieza."];
const TXT0={saludo:"¡Buenos días!",lxv:FRASES.slice(0,15),mj:FRASES.slice(15),sab:["Sábado de vídeos y comandos: aprender también puede ser entretenido.", "Hoy toca consolidar la semana. Lo que veas hoy se queda.", "Mientras otros descansan, tú sumas. El lunes lo notarás.", "Remata la semana con fuerza: mañana, descanso merecido.", "Terminal abierta y cabeza despierta: hoy los comandos son tuyos.", "La semana que cierras hoy es una semana más cerca de la plaza.", "Repasar en sábado es lo que marca la diferencia.", "Último empujón de la semana. Que cuente."],descanso:["Descansar también es parte del plan: mañana rendirás más.","Hoy toca recargar. Paseo, buena comida y nada de temario.","El cerebro consolida lo estudiado mientras descansas. Aprovéchalo.","Desconecta sin culpa: te lo has ganado."],cierre:""};
function fraseDelDia(TEXTOS,HOY){
  var n=Math.round(Date.UTC(HOY.getFullYear(),HOY.getMonth(),HOY.getDate())/864e5);
  var sem=Math.floor((n+3)/7),d=HOY.getDay(),L,i;
  if(d===1||d===3||d===5){L=TEXTOS.lxv;i=sem*3+(d-1)/2;}
  else if(d===2||d===4){L=TEXTOS.mj;i=sem*2+(d-2)/2;}
  else if(d===6){L=TEXTOS.sab;i=sem;}
  else{L=TEXTOS.descanso;i=sem;}
  return L&&L.length?L[((i%L.length)+L.length)%L.length]:"";
}
function construirMensaje(PLAN,TEXTOS,EXAMEN,HOY,EXTRA,RESUMEN){
  EXTRA=EXTRA||[];var extraUsado=false;
  var DESC=TEXTOS.descanso.length?TEXTOS.descanso:[""];
  var p=function(n){return (n<10?"0":"")+n;};
  var k=HOY.getFullYear()+"-"+p(HOY.getMonth()+1)+"-"+p(HOY.getDate());
  var ex=EXAMEN.split("-");
  var t0=new Date(HOY.getFullYear(),HOY.getMonth(),HOY.getDate());
  var dias=Math.round((new Date(+ex[0],ex[1]-1,+ex[2])-t0)/864e5);
  var DN=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  var MN=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var fecha=DN[HOY.getDay()]+" "+HOY.getDate()+" de "+MN[HOY.getMonth()];
  var claves=Object.keys(PLAN).sort();
  var n=Math.round(Date.UTC(HOY.getFullYear(),HOY.getMonth(),HOY.getDate())/864e5);
  var frase=fraseDelDia(TEXTOS,HOY);
  var HITOS={150:"Quedan 150 días: hay tiempo de sobra si no se pierde ninguno.",120:"Cuatro meses por delante. Es el momento de coger ritmo de verdad.",100:"¡Menos de tres cifras a partir de mañana! Cada día cuenta el doble.",90:"Tres meses. Ya se nota todo lo que llevas encima.",60:"Dos meses: toca afianzar y repasar sin miedo.",30:"Un mes. Lo que hay en tu cabeza ya es mucho: ahora a pulirlo.",15:"Dos semanas. Repaso, simulacros y confianza.",7:"Última semana. Confía en todo el trabajo hecho.",1:"Mañana es el examen. Repaso suave, cena tranquila y a dormir pronto. Lo tienes."};
  var e=PLAN[k];
  var descanso=DESC[((Math.floor((n+3)/7)%DESC.length)+DESC.length)%DESC.length];
  var s=(TEXTOS.saludo?TEXTOS.saludo+" ":"")+(dias===1?"Queda 1 día":"Quedan "+dias+" días")+" para el examen.\n";
  if(dias===0)s="¡Hoy es el examen! Todo lo que has estudiado va contigo. Respira, lee despacio y a por ello.\n";
  if(HITOS[dias])s+=HITOS[dias]+"\n";
  if(RESUMEN)s+="\n"+RESUMEN+"\n";
  s+="\n";
  var esLista=Object.prototype.toString.call(e)==="[object Array]";
  if(esLista&&!e.length){
    s+="Hoy, "+fecha+", es día libre.\n\n"+descanso;
  }else if(esLista){
    s+="Hoy, "+fecha+", toca:\n";
    var lista=e.concat(EXTRA).sort(function(a,b){return String(a[0])<String(b[0])?-1:String(a[0])>String(b[0])?1:0;});extraUsado=true;
    for(var i=0;i<lista.length;i++){s+="• "+lista[i][0]+"  "+lista[i][1]+"\n";}
    s+="\n«"+frase+"»";
  }else if(typeof e==="string"){
    s+="Hoy, "+fecha+", es "+e+": día de descanso.\n\n"+descanso;
  }else if(k<claves[0]){
    s+="Hoy, "+fecha+", aún no arranca el plan intensivo (empieza el lunes 14 de diciembre). Deja listos Anki y los PDF.\n\n«"+frase+"»";
  }else if(k>claves[claves.length-1]){
    s+="El plan intensivo terminó el 15 de enero. Hoy toca repaso libre y Anki mientras preparas la siguiente fase.\n\n«"+frase+"»";
  }else if(HOY.getDay()===0){
    s+="Hoy es domingo: descanso completo.\n\n"+descanso;
  }else{
    s+="Hoy, "+fecha+", no hay nada en el plan. Repaso libre y Anki.\n\n«"+frase+"»";
  }
  s=s.replace(/\n\n«»$/,"").replace(/\n\n$/,"");
  if(EXTRA.length&&!extraUsado){s+="\n\nAdemás hoy:";for(var j=0;j<EXTRA.length;j++){s+="\n• "+EXTRA[j][0]+"  "+EXTRA[j][1];}}
  if(TEXTOS.cierre)s+="\n\n"+TEXTOS.cierre;
  return s;
}

/* ============================================================
   Plan TAI · bot de Telegram y avisos de oposiciones de informática
   Cloudflare Worker. Variables que hay que configurar en Cloudflare:
     BOT_TOKEN  (secreto)  token del bot de @BotFather
     CHAT_ID    (texto)    tu ID de chat de Telegram
     CLAVE      (secreto)  una palabra inventada, solo letras y números
     EXAMEN     (texto)    fecha del examen, AAAA-MM-DD (opcional)
   ============================================================ */

const CLAVES = ["informátic", "informatic", "tecnologías de la información", "tecnologias de la informacion", "sistemas y tecnologías", "telecomunicaci", "ciberseguridad", "programador", "analista", "sistemas de información", " tic ", "(tic)"];
const UA = { "User-Agent": "PlanTAI-bot/1.0 (+telegram)" };

/* ---------- fechas en hora de Madrid ---------- */
function partesMadrid(d) {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const o = {}; for (const p of f.formatToParts(d)) o[p.type] = p.value;
  return o;
}
function isoMadrid(d) { const o = partesMadrid(d); return o.year + "-" + o.month + "-" + o.day; }
function relojMadrid(d) { const o = partesMadrid(d); return new Date(+o.year, +o.month - 1, +o.day, +o.hour, +o.minute); }
function sumarDias(iso, n) { const [y, m, d] = iso.split("-").map(Number); const x = new Date(Date.UTC(y, m - 1, d + n)); return x.toISOString().slice(0, 10); }
function fechaBonita(iso) { const [y, m, d] = iso.split("-"); return d + "/" + m + "/" + y; }

/* ---------- utilidades ---------- */
const lista = x => x ? (Array.isArray(x) ? x : [x]) : [];
const enlace = u => (u && typeof u === "object") ? (u.texto || "") : (u || "");
function limpia(s) {
  return String(s || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, " ")
    .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&quot;/g, "\"").replace(/&apos;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/\s+/g, " ").trim();
}
function esInfo(txt) { const b = (" " + txt + " ").toLowerCase(); return CLAVES.some(k => b.includes(k)); }
function esDelDia(s, iso) { s = String(s || ""); if (s.includes(iso)) return true; const t = Date.parse(s); return !isNaN(t) && isoMadrid(new Date(t)) === iso; }
function campo(b, tag) { const m = b.match(new RegExp("<" + tag + "[^>]*>([\\s\\S]*?)</" + tag + ">")); return m ? limpia(m[1]) : ""; }

async function descargar(url, accept) {
  try {
    const r = await fetch(url, { headers: Object.assign({ Accept: accept }, UA), cf: { cacheTtl: 300 } });
    if (!r.ok) return { ok: false, error: "HTTP " + r.status };
    return { ok: true, texto: await r.text() };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
}

/* ---------- boletines ---------- */
async function leerBOE(iso) {
  const out = { estado: [], prov: [], error: "" };
  const r = await descargar("https://www.boe.es/datosabiertos/api/boe/sumario/" + iso.replace(/-/g, ""), "application/json");
  if (!r.ok) { out.error = r.error === "HTTP 404" ? "sin BOE ese día" : r.error; return out; }
  let j = null; try { j = JSON.parse(r.texto); } catch (e) { out.error = "respuesta no válida"; return out; }
  const diarios = (j && j.data && j.data.sumario) ? lista(j.data.sumario.diario) : [];
  for (const di of diarios) for (const se of lista(di.seccion)) {
    if (String(se.codigo).toUpperCase() !== "2B") continue;
    for (const de of lista(se.departamento)) {
      let items = lista(de.item);
      for (const ep of lista(de.epigrafe)) items = items.concat(lista(ep.item));
      const local = /administraci[oó]n local/i.test(de.nombre || "");
      for (const it of items) {
        const t = limpia(it.titulo), url = it.url_html || enlace(it.url_pdf), info = esInfo(t + " " + (de.nombre || ""));
        const prov = local && /\(sevilla\)|\(c[aá]diz\)|diputaci[oó]n provincial de (sevilla|c[aá]diz)|ayuntamiento de (sevilla|c[aá]diz)[ ,.]/i.test(t + " ");
        if (prov) out.prov.push("• " + (info ? "[INFORMÁTICA] " : "") + t + "\n" + url);
        else if (info) out.estado.push("• " + (de.nombre || "") + "\n" + t + "\n" + url);
      }
    }
  }
  return out;
}
async function leerBOJA(iso) {
  const out = { items: [], error: "" };
  const r = await descargar("https://www.juntadeandalucia.es/boja/distribucion/s53.xml", "application/atom+xml, application/xml, text/xml");
  if (!r.ok) { out.error = r.error; return out; }
  for (const m of r.texto.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const b = m[1], t = campo(b, "title"), l = (b.match(/<link[^>]*href="([^"]+)"/) || [])[1] || "";
    if (esDelDia(campo(b, "updated"), iso) && esInfo(t + " " + campo(b, "content"))) out.items.push("• " + t + "\n" + limpia(l));
  }
  return out;
}
async function leerDOE(iso) {
  const out = { items: [], error: "" };
  const r = await descargar("https://doe.juntaex.es/rss/rss.php?seccion=2", "application/rss+xml, application/xml, text/xml");
  if (!r.ok) { out.error = r.error; return out; }
  for (const m of r.texto.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const b = m[1], t = campo(b, "title"), d = campo(b, "description");
    if (esDelDia(campo(b, "pubDate"), iso) && esInfo(t + " " + d)) out.items.push("• " + t + "\n" + campo(b, "link"));
  }
  return out;
}

async function buscarOposiciones(iso) {
  const [boe, boja, doe] = await Promise.all([leerBOE(iso), leerBOJA(iso), leerDOE(iso)]);
  const partes = [];
  const bloque = (nombre, arr) => { if (arr.length) partes.push("▸ " + nombre + " (" + arr.length + ")\n\n" + arr.join("\n\n")); };
  bloque("ESTADO · BOE", boe.estado);
  bloque("ANDALUCÍA · BOJA", boja.items);
  bloque("EXTREMADURA · DOE", doe.items);
  bloque("PROVINCIAS DE SEVILLA Y CÁDIZ · ayuntamientos y diputaciones (anuncio en el BOE)", boe.prov);
  const fallos = [["BOE", boe.error], ["BOJA", boja.error], ["DOE", doe.error]].filter(x => x[1]).map(x => x[0] + ": " + x[1]);
  let texto = "Oposiciones de informática · " + fechaBonita(iso) + "\n\n";
  texto += partes.length ? partes.join("\n\n————————\n\n") : "No hay convocatorias de informática en el BOE, el BOJA, el DOE ni de ayuntamientos de Sevilla y Cádiz.";
  if (fallos.length) texto += "\n\n(No se pudo consultar " + fallos.join(" · ") + ")";
  return { hay: partes.length > 0, texto };
}

/* ---------- Telegram ---------- */
async function enviar(env, texto, chat) {
  const trozos = [];
  let t = String(texto);
  while (t.length > 3900) { let c = t.lastIndexOf("\n\n", 3900); if (c < 1000) c = 3900; trozos.push(t.slice(0, c)); t = t.slice(c).replace(/^\s+/, ""); }
  trozos.push(t);
  for (const tr of trozos) {
    await fetch("https://api.telegram.org/bot" + env.BOT_TOKEN + "/sendMessage", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat || env.CHAT_ID, text: tr, disable_web_page_preview: true })
    });
  }
}
async function tg(env, metodo, datos) {
  const r = await fetch("https://api.telegram.org/bot" + env.BOT_TOKEN + "/" + metodo, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos || {}) });
  return r.json();
}

const AYUDA = "Puedes escribirme:\n\n/oposiciones · busca ahora en BOE, BOJA, DOE y Sevilla/Cádiz\n/oposiciones ayer · lo mismo, para ayer (o una fecha: /oposiciones 22/12/2026)\n/hoy · el plan de estudio de hoy\n/manana · el plan de mañana\n/ayuda · esta lista";

function fechaPedida(txt, hoy) {
  if (/ayer/.test(txt)) return sumarDias(hoy, -1);
  const m = txt.match(/(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{2,4}))?/);
  if (m) { let y = m[3] ? +m[3] : +hoy.slice(0, 4); if (y < 100) y += 2000; return y + "-" + String(m[2]).padStart(2, "0") + "-" + String(m[1]).padStart(2, "0"); }
  return hoy;
}

async function responder(env, msg) {
  const txt = String(msg.text || "").trim().toLowerCase();
  const hoy = isoMadrid(new Date());
  if (/^\/?(oposiciones|opos|boe)\b/.test(txt)) {
    const iso = fechaPedida(txt, hoy);
    await enviar(env, "Buscando oposiciones del " + fechaBonita(iso) + "…");
    const r = await buscarOposiciones(iso);
    await enviar(env, r.texto);
  } else if (/^\/?(hoy|plan|temario)\b/.test(txt)) {
    await enviar(env, planDelDia(env, relojMadrid(new Date())));
  } else if (/^\/?(manana|mañana)\b/.test(txt)) {
    const d = relojMadrid(new Date()); d.setDate(d.getDate() + 1);
    await enviar(env, planDelDia(env, d));
  } else {
    await enviar(env, AYUDA);
  }
}
function planDelDia(env, fecha) {
  return construirMensaje(PLAN, TXT0, env.EXAMEN || "2027-04-24", fecha, [], "");
}

/* ---------- punto de entrada ---------- */
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const ok = env.CLAVE && url.searchParams.get("clave") === env.CLAVE;

    if (request.method === "POST" && url.pathname === "/telegram") {
      if (!env.CLAVE || request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.CLAVE) return new Response("no", { status: 403 });
      let upd = null; try { upd = await request.json(); } catch (e) {}
      const msg = upd && (upd.message || upd.edited_message);
      if (msg && msg.chat && String(msg.chat.id) === String(env.CHAT_ID) && msg.text) ctx.waitUntil(responder(env, msg));
      return new Response("ok");
    }
    if (url.pathname === "/instalar") {
      if (!ok) return new Response("Falta ?clave= o no coincide con CLAVE", { status: 403 });
      const a = await tg(env, "setWebhook", { url: url.origin + "/telegram", secret_token: env.CLAVE, allowed_updates: ["message", "edited_message"], drop_pending_updates: true });
      const b = await tg(env, "setMyCommands", { commands: [
        { command: "oposiciones", description: "Buscar oposiciones de informática hoy" },
        { command: "hoy", description: "Plan de estudio de hoy" },
        { command: "manana", description: "Plan de estudio de mañana" },
        { command: "ayuda", description: "Qué puedo hacer" }] });
      const c = await tg(env, "getWebhookInfo");
      if (a.ok) await enviar(env, "Bot instalado. Escríbeme /ayuda para ver lo que puedo hacer.");
      return new Response(JSON.stringify({ webhook: a, comandos: b, info: c }, null, 2), { headers: { "Content-Type": "application/json; charset=utf-8" } });
    }
    if (url.pathname === "/probar") {
      if (!ok) return new Response("Falta ?clave= o no coincide con CLAVE", { status: 403 });
      const iso = url.searchParams.get("fecha") || isoMadrid(new Date());
      const r = await buscarOposiciones(iso);
      if (url.searchParams.get("enviar") === "1") await enviar(env, r.texto);
      return new Response(r.texto, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }
    return new Response("Plan TAI bot: funcionando.", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
  },

  async scheduled(event, env, ctx) {
    const r = await buscarOposiciones(isoMadrid(new Date()));
    if (r.hay) await enviar(env, r.texto);
  }
};
