{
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
const BLOCKS0=[["b1","Arquitectura hardware y RAID/LVM","Grimorio I, págs. 1–108","2026-12-14"],["b2","Redes OSI/TCP-IP y subnetting","Grimorio I, págs. 109–216","2026-12-15"],["b3","Constitución Española de 1978","03_TAI_LEYES, págs. 1–45","2026-12-16"],["b4","Leyes 39/2015 y 40/2015","03_TAI_LEYES, págs. 46–93","2026-12-17"],["b5","Sistemas operativos y CPU","02_TAI_INFORMATICA, págs. 1–95","2026-12-21"],["b6","BBDD, SQL y normalización","02_TAI_INFORMATICA, págs. 96–190","2026-12-22"],["b7","Windows Server y Active Directory","Grimorio II, bloque 1","2026-12-23"],["b8","Cortafuegos y seguridad de red","Grimorio II, bloque 2","2026-12-28"],["b9","ENS (RD 311/2022) y ENI (RD 4/2010)","03_TAI_LEYES / Grimorio II","2026-12-29"],["b10","Herramientas del CCN-CERT","INAP avanzado: las mujeres del CCN","2026-12-30"],["b11","Big Data, Hadoop y NoSQL","Grimorio I / cuaderno","2027-01-04"],["b12","Reglamento europeo de IA","UE 2024/1689","2027-01-07"],["b13","Métrica v3 y patrones GoF","02_TAI_INFORMATICA / cuaderno","2027-01-11"],["b14","Simulacro de examen completo","Evaluación integrada","2027-01-14"]].map(([id,name,src,due])=>({id,name,src,due,st:0}));

function fraseDelDia(TEXTOS,HOY){
  var n=Math.round(Date.UTC(HOY.getFullYear(),HOY.getMonth(),HOY.getDate())/864e5);
  var sem=Math.floor((n+3)/7),d=HOY.getDay(),L,i;
  if(d===1||d===3||d===5){L=TEXTOS.lxv;i=sem*3+(d-1)/2;}
  else if(d===2||d===4){L=TEXTOS.mj;i=sem*2+(d-2)/2;}
  else if(d===6){L=TEXTOS.sab;i=sem;}
  else{L=TEXTOS.descanso;i=sem;}
  return L&&L.length?L[((i%L.length)+L.length)%L.length]:"";
}
function whatsappHoy(AHORA){
  var p=function(n){return (n<10?"0":"")+n;};
  var k=AHORA.getFullYear()+"-"+p(AHORA.getMonth()+1)+"-"+p(AHORA.getDate());
  var f=(typeof global==="function")?global("WAFECHA"):"";
  var h=(typeof global==="function")?String(global("WAHORA")||""):"";
  return (f===k&&/^\d{2}:\d{2}$/.test(h))?h:"";
}
function avisoMovil(PLAN,AVISOS,SIN_ANKI,AHORA,PAUSA,PRUEBA){
  var azar=function(){return AVISOS.length?AVISOS[Math.floor(Math.random()*AVISOS.length)]:"";};
  if(PRUEBA)return {aviso:azar(),dentro:true,motivo:"Modo prueba: avisa siempre."};
  var p=function(n){return (n<10?"0":"")+n;};
  var k=AHORA.getFullYear()+"-"+p(AHORA.getMonth()+1)+"-"+p(AHORA.getDate());
  var e=PLAN[k];
  if(Object.prototype.toString.call(e)!=="[object Array]"||!e.length)return {aviso:"",dentro:false,motivo:"Hoy ("+k+") no hay tareas en el plan: no avisa."};
  var m=AHORA.getHours()*60+AHORA.getMinutes(),ahora=p(AHORA.getHours())+":"+p(AHORA.getMinutes());
  var franjas=[],dentro="";
  for(var i=0;i<e.length;i++){
    if(SIN_ANKI&&/anki/i.test(e[i][1]))continue;
    var h=String(e[i][0]).match(/(\d{1,2})[:.](\d{2})\s*[–—-]\s*(\d{1,2})[:.](\d{2})/);
    if(!h)continue;
    franjas.push(e[i][0]);
    var a=+h[1]*60+ +h[2],b=+h[3]*60+ +h[4];
    if(m>=a&&m<b&&!dentro)dentro=e[i][0];
  }
  if(!dentro)return {aviso:"",dentro:false,motivo:"Son las "+ahora+": fuera de las franjas de hoy ("+(franjas.join(", ")||"ninguna")+")."};
  if(PAUSA){var q=PAUSA.split(":");var q0=+q[0]*60+ +q[1];if(m>=q0&&m<q0+30)return {aviso:"",dentro:true,motivo:"Pausa de 30 minutos por el WhatsApp desde las "+PAUSA+"."};}
  if(!AVISOS.length)return {aviso:"",dentro:true,motivo:"No hay frases de aviso en la app."};
  return {aviso:azar(),dentro:true,motivo:"Son las "+ahora+": dentro de la franja "+dentro+"."};
}
function tarjetaNFC(PLAN,SIN_ANKI,AHORA){
  var G=function(n){var v=(typeof global==="function")?global(n):"";return (v===undefined||v===null||String(v).charAt(0)==="%")?"":String(v);};
  var SG=function(n,v){if(typeof setGlobal==="function")setGlobal(n,v);};
  var p=function(n){return (n<10?"0":"")+n;};
  var hoy=AHORA.getFullYear()+"-"+p(AHORA.getMonth()+1)+"-"+p(AHORA.getDate());
  var dur=function(min){return min<1?"menos de 1 min":min<60?min+" min":Math.floor(min/60)+" h "+(min%60)+" min";};
  var pausado=G("AVISOPAUSA")===hoy;
  var porTarjeta=G("ESTUDIANDO")==="si"&&G("ESTFECHA")===hoy;
  var enHorario=avisoMovil(PLAN,["x"],SIN_ANKI,AHORA,"",false).dentro;
  if(!pausado&&(porTarjeta||enHorario)){
    var desde=G("MOVILDESDE");
    if(desde&&G("MOVILFECHA")===hoy)SG("MOVILSEG",String(+(G("MOVILSEG")||0)+Math.max(0,Math.round((AHORA.getTime()-(+desde))/1000))));
    SG("MOVILDESDE","");SG("AVISOPAUSA",hoy);SG("ESTUDIANDO","no");
    var ini=+G("ESTINICIO")||0;
    var veces=G("MOVILFECHA")===hoy?(+G("MOVILVECES")||0):0,seg=G("MOVILFECHA")===hoy?(+G("MOVILSEG")||0):0;
    var t="Sesión de estudio terminada.";
    if(porTarjeta&&ini)t+="\nHas estudiado "+dur(Math.round((AHORA.getTime()-ini)/60000))+".";
    t+="\nHoy, estudiando, has cogido el móvil "+veces+(veces===1?" vez":" veces")+" y lo has usado "+dur(Math.floor(seg/60))+".";
    t+="\n\nAvisos parados hasta que vuelvas a pasar la tarjeta.";
    return {accion:"parar",texto:t};
  }
  SG("AVISOPAUSA","");SG("ESTUDIANDO","si");SG("ESTFECHA",hoy);SG("ESTINICIO",String(AHORA.getTime()));
  return {accion:"empezar",texto:"Sesión de estudio iniciada. ¡A por ello!"};
}
function contarUso(DENTRO,AHORA){
  var G=function(n){var v=(typeof global==="function")?global(n):"";return (v===undefined||v===null||String(v).charAt(0)==="%")?"":String(v);};
  var SG=function(n,v){if(typeof setGlobal==="function")setGlobal(n,v);};
  var p=function(n){return (n<10?"0":"")+n;};
  var k=AHORA.getFullYear()+"-"+p(AHORA.getMonth()+1)+"-"+p(AHORA.getDate());
  if(G("MOVILFECHA")!==k){if(G("MOVILFECHA")){SG("MOVILAYERFECHA",G("MOVILFECHA"));SG("MOVILAYERVECES",G("MOVILVECES")||"0");SG("MOVILAYERSEG",G("MOVILSEG")||"0");}SG("MOVILFECHA",k);SG("MOVILVECES","0");SG("MOVILSEG","0");SG("MOVILDESDE","");}
  var repaso=G("MOVILREPASO")==="1";if(repaso)SG("MOVILREPASO","");
  if(!DENTRO)return "";
  var veces=+(G("MOVILVECES")||0);
  if(!repaso){veces++;SG("MOVILVECES",String(veces));}
  var desde=G("MOVILDESDE");if(!desde){desde=String(AHORA.getTime());SG("MOVILDESDE",desde);}
  var seg=+(G("MOVILSEG")||0)+Math.max(0,Math.round((AHORA.getTime()-(+desde))/1000));
  var min=Math.floor(seg/60),t=min<1?"menos de 1 min":min<60?min+" min":Math.floor(min/60)+" h "+(min%60)+" min";
  return "Hoy en horas de estudio:\n• Has cogido el móvil "+veces+(veces===1?" vez":" veces")+"\n• Lo has usado "+t;
}
function resumenUso(PLAN,AHORA){
  var G=function(n){var v=(typeof global==="function")?global(n):"";return (v===undefined||v===null||String(v).charAt(0)==="%")?"":String(v);};
  var p=function(n){return (n<10?"0":"")+n;};
  var key=function(d){return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate());};
  var hoy=key(AHORA),f,v,sg;
  if(G("MOVILFECHA")&&G("MOVILFECHA")!==hoy){f=G("MOVILFECHA");v=G("MOVILVECES");sg=G("MOVILSEG");}
  else{f=G("MOVILAYERFECHA");v=G("MOVILAYERVECES");sg=G("MOVILAYERSEG");}
  if(!f)return "";
  var d=new Date(AHORA.getFullYear(),AHORA.getMonth(),AHORA.getDate()),ult="",dist=0;
  for(var i=1;i<=7;i++){d.setDate(d.getDate()-1);var e=PLAN[key(d)];if(Object.prototype.toString.call(e)==="[object Array]"&&e.length){ult=key(d);dist=i;break;}}
  if(!ult||f!==ult)return "";
  var DN=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  var cuando=dist===1?"Ayer":"El "+DN[d.getDay()];
  v=+v||0;sg=+sg||0;
  var min=Math.floor(sg/60),t=min<1?"menos de 1 min":min<60?min+" min":Math.floor(min/60)+" h "+(min%60)+" min";
  if(!v)return cuando+", en horas de estudio, no cogiste el móvil ni una vez. ¡Así se hace!";
  return cuando+", en horas de estudio, cogiste el móvil "+v+(v===1?" vez":" veces")+" y lo usaste "+t+". "+(v<=3?"¡Bien hecho, sigue así!":"Hoy, a por menos.");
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

const $=id=>document.getElementById(id);
const on=(id,ev,fn)=>{const e=$(id);if(e)e.addEventListener(ev,fn);};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>(n<10?"0":"")+n;
const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const parse=s=>{const a=s.split("-");return new Date(+a[0],a[1]-1,+a[2]);};
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const fmt=(d,o)=>d.toLocaleDateString("es-ES",o);
const START="2026-12-14",END="2027-01-15";
const KEY="planTAI-v1";

let S={exam:"2027-04-24",blocks:BLOCKS0.map(b=>({...b})),tasks:{}};
try{const raw=localStorage.getItem(KEY);if(raw){const o=JSON.parse(raw);if(o&&o.blocks)S=o;}}catch(e){}
S.tasks=S.tasks||{};S.planEdits=S.planEdits||{};
const TXT0={saludo:"¡Buenos días!",lxv:FRASES.slice(0,15),mj:FRASES.slice(15),sab:["Sábado de vídeos y comandos: aprender también puede ser entretenido.", "Hoy toca consolidar la semana. Lo que veas hoy se queda.", "Mientras otros descansan, tú sumas. El lunes lo notarás.", "Remata la semana con fuerza: mañana, descanso merecido.", "Terminal abierta y cabeza despierta: hoy los comandos son tuyos.", "La semana que cierras hoy es una semana más cerca de la plaza.", "Repasar en sábado es lo que marca la diferencia.", "Último empujón de la semana. Que cuente."],descanso:["Descansar también es parte del plan: mañana rendirás más.","Hoy toca recargar. Paseo, buena comida y nada de temario.","El cerebro consolida lo estudiado mientras descansas. Aprovéchalo.","Desconecta sin culpa: te lo has ganado."],cierre:""};
if(S.msg&&S.msg.frases&&!S.msg.lxv){S.msg.lxv=S.msg.frases;}if(S.msg)delete S.msg.frases;
const T=()=>Object.assign({},TXT0,S.msg||{});
const AV0={frases:["¿Es más importante eso que tu futuro?","¿Esto te acerca a la plaza o te aleja?","Deja el móvil. El temario no se estudia solo.","¿De verdad lo necesitas ahora? Vuelve al PDF.","Tu plaza no está en esa pantalla.","Cinco minutos de móvil son cinco minutos menos de temario.","Hora de estudio: el móvil puede esperar, tu examen no.","¿Qué diría tu yo del día del examen si te viera ahora?"],sinAnki:true};
const AV=()=>Object.assign({},AV0,S.av||{});
const P=()=>Object.assign({},PLAN,S.planEdits||{});
let editing=false,draft=[],editBlk=null;

const todayISO=()=>iso(new Date());
let sel=todayISO();
if(sel<START)sel=START;if(sel>END)sel=END;

function save(){
  try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}
}
const D8=/^\d{4}-\d{2}-\d{2}$/;
function sanitize(st){
  if(!st||!Array.isArray(st.blocks)||!D8.test(String(st.exam||"")))return null;
  const Ls=x=>Array.isArray(x)?x.filter(y=>typeof y==="string").slice(0,200):[];
  const n={exam:st.exam,blocks:st.blocks.filter(b=>b&&typeof b.name==="string"&&D8.test(String(b.due))).map(b=>({id:String(b.id||("c"+Math.random().toString(36).slice(2))),name:b.name,src:String(b.src||""),due:String(b.due),st:[0,1,2].includes(b.st)?b.st:0})),tasks:{},planEdits:{}};
  const t=st.tasks&&typeof st.tasks==="object"?st.tasks:{};
  for(const k in t){if(D8.test(k)&&Array.isArray(t[k]))n.tasks[k]=t[k].filter(x=>Number.isInteger(x)&&x>=0&&x<30);}
  const pe=st.planEdits&&typeof st.planEdits==="object"?st.planEdits:{};
  for(const k in pe){if(D8.test(k)&&Array.isArray(pe[k]))n.planEdits[k]=pe[k].filter(r=>Array.isArray(r)&&typeof r[1]==="string").slice(0,20).map(r=>[String(r[0]||""),r[1]]);}
  const m=st.msg;if(m&&typeof m==="object")n.msg={saludo:String(m.saludo||""),lxv:Ls(m.lxv||m.frases),mj:Ls(m.mj||m.frases),sab:Ls(m.sab||m.frases),descanso:Ls(m.descanso),cierre:String(m.cierre||"")};
  if(st.av&&typeof st.av==="object"&&Array.isArray(st.av.frases))n.av={frases:Ls(st.av.frases),sinAnki:st.av.sinAnki!==false,prueba:!!st.av.prueba};
  if(typeof st.copied==="string")n.copied=st.copied;
  if(typeof st.copiedAv==="string")n.copiedAv=st.copiedAv;
  if(typeof st.copiedNfc==="string")n.copiedNfc=st.copiedNfc;
  return n;
}
function note(t){$("saveNote").textContent=t;}

function dayInfo(k){
  const e=P()[k];
  if(Array.isArray(e)&&e.length)return{type:"study",items:e};
  if(Array.isArray(e))return{type:"rest",label:"Día libre"};
  if(typeof e==="string")return{type:"fest",label:e};
  if(k<START||k>END)return{type:"out"};
  return{type:"rest",label:"Domingo"};
}
function dayState(k){
  const i=dayInfo(k);if(i.type!=="study")return null;
  const d=(S.tasks[k]||[]).length;
  return d===0?"none":d>=i.items.length?"full":"part";
}

function renderHero(){if(!$("days"))return;
  const ex=parse(S.exam),t=parse(todayISO());
  $("days").textContent=Math.max(0,Math.round((ex-t)/864e5));
  $("exLabel").textContent=fmt(ex,{day:"numeric",month:"long",year:"numeric"});
  $("exam").value=S.exam;
  const pl=P(),keys=Object.keys(pl).filter(k=>Array.isArray(pl[k]));
  let tot=0,done=0;keys.forEach(k=>{tot+=pl[k].length;done+=Math.min((S.tasks[k]||[]).length,pl[k].length);});
  const pct=tot?Math.round(done/tot*100):0;
  $("planPct").textContent=pct+"% de las sesiones hechas ("+done+" de "+tot+")";
  $("planBar").style.width=pct+"%";
}

function renderDay(){if(!$("dayBody"))return;
  const d=parse(sel),i=dayInfo(sel),isToday=sel===todayISO();
  $("hoyT").textContent=(isToday?"Hoy, ":"")+fmt(d,{weekday:"long",day:"numeric",month:"long"});
  const kinds={study:d.getDay()===5?"Día de clase":d.getDay()===6?"Día de vídeos y comandos":"Día estándar",fest:"Festivo excluido",rest:"Descanso",out:"Fuera del plan intensivo"};
  $("dayKind").textContent=kinds[i.type];
  const edited=!!S.planEdits[sel];
  const tools='<div class="edrow"><button data-act="edit">'+(i.type==="study"?"Editar este día":"Añadir tareas a este día")+'</button>'+(edited?'<button data-act="restore">Volver al plan original</button>':'')+'</div>';
  if(editing){
    $("dayBody").innerHTML='<div class="ed">'+draft.map((r,j)=>'<div class="er"><input aria-label="Horario de la tarea '+(j+1)+'" data-i="'+j+'" data-f="0" value="'+esc(r[0])+'" placeholder="09:00–14:00"><textarea aria-label="Tarea '+(j+1)+'" data-i="'+j+'" data-f="1" rows="2" placeholder="Qué toca estudiar">'+esc(r[1])+'</textarea><button class="xb" data-act="rm" data-i="'+j+'" aria-label="Quitar tarea '+(j+1)+'">×</button></div>').join("")+'<div class="edrow"><button data-act="add">+ Añadir tarea</button><button class="pri" data-act="save">Guardar</button><button data-act="cancel">Cancelar</button></div><p class="small">Si guardas el día sin tareas, queda como día libre.</p></div>';
    $("prev").disabled=sel<=START;$("next").disabled=sel>=END;
    return;
  }
  if(i.type==="study"){
    const dn=S.tasks[sel]||[];
    $("dayBody").innerHTML='<ul class="tasks">'+i.items.map((it,j)=>{const on=dn.includes(j);return '<li class="'+(on?"done":"")+'"><label><input type="checkbox" data-j="'+j+'"'+(on?" checked":"")+'><span class="h">'+esc(it[0])+'</span><span class="t">'+esc(it[1])+'</span></label></li>';}).join("")+'</ul><p class="quote">'+(fraseDelDia(T(),d)?esc(fraseDelDia(T(),d)):"Sin frase de ánimo para este día")+'</p>'+tools;
  }else{
    $("dayBody").innerHTML='<div class="rest">'+(i.type==="fest"?esc(i.label)+": descanso. Desconecta, que también es parte del plan.":i.type==="rest"?(i.label==="Domingo"?"Domingo de descanso completo.":"Día libre, sin tareas."):"Este día no forma parte del plan intensivo.")+'</div>'+(i.type==="out"?"":tools);
  }
  $("prev").disabled=sel<=START;$("next").disabled=sel>=END;
}

function renderCal(){if(!$("cal"))return;
  let h=["L","M","X","J","V","S","D"].map(x=>'<span class="wd">'+x+'</span>').join("");
  const t=todayISO();
  for(let d=parse(START);iso(d)<="2027-01-17";d=addD(d,1)){
    const k=iso(d),i=dayInfo(k),st=dayState(k);
    const cls=[i.type!=="study"?"off":"",st==="full"?"full":st==="part"?"part":"",k===sel?"sel":"",k===t?"today":""].join(" ");
    const lab=i.type==="study"?(st==="full"?"hecho":st==="part"?"a medias":""):i.type==="fest"?"festivo":i.type==="rest"?"descanso":"";
    h+='<button class="'+cls+'" data-k="'+k+'" aria-label="'+fmt(d,{weekday:"long",day:"numeric",month:"long"})+(lab?", "+lab:"")+'"'+(k===sel?' aria-current="date"':'')+'>'+d.getDate()+(d.getDate()===1||k===START?'<small>'+fmt(d,{month:"short"})+'</small>':'')+'</button>';
  }
  $("cal").innerHTML=h;
}

const STL=["Pendiente","Estudiado","Repasado"];
let lastDel=null;
function renderBlocks(){if(!$("blocks"))return;
  const t=todayISO(),b=[...S.blocks].sort((x,y)=>x.due<y.due?-1:x.due>y.due?1:0);
  const n=b.length,r=b.filter(x=>x.st===2).length,e=b.filter(x=>x.st===1).length,late=b.filter(x=>x.st===0&&x.due<t).length;
  $("blkSum").innerHTML='<b>'+(r+e)+' de '+n+'</b> bloques estudiados, '+r+' ya repasados. '+(late?'<b style="color:var(--claret)">'+late+' '+(late===1?"bloque va":"bloques van")+' con retraso.</b>':'Vas al día.');
  $("stack").innerHTML=n?'<i style="width:'+(r/n*100)+'%;background:var(--teal)"></i><i style="width:'+(e/n*100)+'%;background:var(--tealsoft)"></i>':'';
  $("stack").setAttribute("aria-label",r+" repasados, "+e+" estudiados y "+(n-r-e)+" pendientes de "+n);
  $("blocks").innerHTML=b.map(x=>x.id===editBlk?'<li class="bed"><label>Nombre<input id="eName" value="'+esc(x.name)+'"></label><label>Documento o páginas<input id="eSrc" value="'+esc(x.src||"")+'"></label><label>Fecha prevista<input id="eDue" type="date" value="'+esc(x.due)+'"></label><div class="edrow"><button class="pri" data-bsave="'+esc(x.id)+'">Guardar</button><button data-bcancel="1">Cancelar</button></div></li>':'<li class="'+(x.st===0&&x.due<t?"late":"")+'"><span class="d">'+esc(fmt(parse(x.due),{day:"numeric",month:"short"}))+'</span><span class="n">'+esc(x.name)+'<span class="s">'+esc(x.src||"")+'</span></span><button class="st" data-id="'+esc(x.id)+'" data-v="'+x.st+'" aria-label="'+esc(x.name)+': '+STL[x.st]+'. Cambiar estado">'+STL[x.st]+'</button><button class="del" data-del="'+esc(x.id)+'" aria-label="Quitar '+esc(x.name)+'">×</button><button class="edb" data-edit="'+esc(x.id)+'" aria-label="Editar '+esc(x.name)+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"></path><path d="M14 6l4 4"></path></svg></button></li>').join("");
}

function renderTk(){if(!$("msg"))return;
  const d=parse(sel);
  $("msg").textContent=construirMensaje(P(),T(),S.exam,d);
  const sc=tasker();$("tkCode").textContent=sc;
  const w=$("tkWarn");
  if(!S.copied){w.hidden=false;w.textContent="Todavía no has copiado el script. Cópialo y pégalo en Tasker.";}
  else if(S.copied!==hash(sc)){w.hidden=false;w.textContent="Has cambiado el plan, la fecha o los textos desde la última vez que copiaste el script. Vuelve a copiarlo y pégalo en Tasker.";}
  else w.hidden=true;
  renderTg();renderAv();renderNfc();
}
function tasker(){
  return "/* Plan TAI · mensaje diario para Tasker */\n/* Deja las variables en minúsculas (mensaje, mensaje_json) para usarlas en las acciones siguientes. */\nvar EXAMEN = \""+S.exam+"\";\nvar PLAN = "+JSON.stringify(P())+";\nvar TEXTOS = "+JSON.stringify(T())+";\n"+fraseDelDia.toString()+"\n"+whatsappHoy.toString()+"\n"+resumenUso.toString()+"\n"+construirMensaje.toString()+"\nvar WA = whatsappHoy(new Date());\nvar mensaje = construirMensaje(PLAN, TEXTOS, EXAMEN, new Date(), WA ? [[WA, \"Leer el grupo de WhatsApp de la oposición\"]] : [], resumenUso(PLAN, new Date()));\nvar mensaje_json = JSON.stringify(mensaje);\n";
}

function render(){fillTxt();fillAv();renderHero();renderDay();renderCal();renderBlocks();renderTk();}

on("exam","change",e=>{if(e.target.value){S.exam=e.target.value;save();renderHero();renderTk();}});
on("prev","click",()=>{sel=iso(addD(parse(sel),-1));editing=false;renderDay();renderCal();renderTk();});
on("next","click",()=>{sel=iso(addD(parse(sel),1));editing=false;renderDay();renderCal();renderTk();});
on("goToday","click",()=>{let t=todayISO();if(t<START)t=START;if(t>END)t=END;sel=t;editing=false;renderDay();renderCal();renderTk();});
on("cal","click",e=>{const b=e.target.closest("button[data-k]");if(!b)return;sel=b.dataset.k;editing=false;renderDay();renderCal();renderTk();});
on("dayBody","change",e=>{const j=+e.target.dataset.j;if(isNaN(j))return;const a=new Set(S.tasks[sel]||[]);e.target.checked?a.add(j):a.delete(j);S.tasks[sel]=[...a].sort();save();renderHero();renderDay();renderCal();});
on("dayBody","input",e=>{const i=+e.target.dataset.i,f=+e.target.dataset.f;if(editing&&!isNaN(i)&&!isNaN(f)&&draft[i])draft[i][f]=e.target.value;});
on("dayBody","click",e=>{
  const b=e.target.closest("button[data-act]");if(!b)return;
  const a=b.dataset.act;
  const fix=()=>{const n=(P()[sel]||[]).length;if(S.tasks[sel])S.tasks[sel]=S.tasks[sel].filter(j=>j<n);};
  if(a==="edit"){const e0=P()[sel];draft=(Array.isArray(e0)?e0:[]).map(r=>[r[0],r[1]]);if(!draft.length)draft.push(["09:00–14:00",""]);editing=true;renderDay();document.querySelector(".er textarea")?.focus();}
  else if(a==="add"){draft.push(["",""]);renderDay();const t=document.querySelectorAll(".er input");t[t.length-1]?.focus();}
  else if(a==="rm"){draft.splice(+b.dataset.i,1);renderDay();}
  else if(a==="cancel"){editing=false;renderDay();}
  else if(a==="save"){
    const rows=draft.map(r=>[r[0].trim(),r[1].trim()]).filter(r=>r[1]);
    const orig=Array.isArray(PLAN[sel])?PLAN[sel]:null;
    if(orig&&JSON.stringify(rows)===JSON.stringify(orig))delete S.planEdits[sel];
    else if(!orig&&!rows.length)delete S.planEdits[sel];
    else S.planEdits[sel]=rows;
    fix();editing=false;save();render();
  }
  else if(a==="restore"){delete S.planEdits[sel];fix();save();render();}
});
on("blocks","click",e=>{
  const ed=e.target.closest("[data-edit]"),bs=e.target.closest("[data-bsave]"),bc=e.target.closest("[data-bcancel]");
  if(ed){editBlk=ed.dataset.edit;renderBlocks();$("eName")?.focus();return;}
  if(bc){const id=editBlk;editBlk=null;renderBlocks();document.querySelector('[data-edit="'+CSS.escape(id)+'"]')?.focus();return;}
  if(bs){const b=S.blocks.find(x=>x.id===bs.dataset.bsave),n=$("eName").value.trim(),du=$("eDue").value;if(b&&n&&du){b.name=n;b.src=$("eSrc").value.trim();b.due=du;editBlk=null;save();renderBlocks();}return;}
  const s=e.target.closest("[data-id]"),d=e.target.closest("[data-del]");
  if(s){const b=S.blocks.find(x=>x.id===s.dataset.id);if(b){b.st=(b.st+1)%3;save();renderBlocks();document.querySelector('[data-id="'+CSS.escape(b.id)+'"]')?.focus();}}
  if(d){const i=S.blocks.findIndex(x=>x.id===d.dataset.del);if(i>-1){lastDel={b:S.blocks[i],i};S.blocks.splice(i,1);save();renderBlocks();$("undoTxt").textContent="Has quitado «"+lastDel.b.name+"».";$("undo").style.display="flex";}}
});
on("undoBtn","click",()=>{if(lastDel){S.blocks.splice(lastDel.i,0,lastDel.b);lastDel=null;save();renderBlocks();}$("undo").style.display="none";});
on("addf","submit",e=>{e.preventDefault();const name=$("fName").value.trim(),due=$("fDue").value;if(!name||!due)return;S.blocks.push({id:"c"+Date.now(),name,src:$("fSrc").value.trim(),due,st:0});save();renderBlocks();e.target.reset();$("fName").focus();});
async function copyText(t){
  try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(t);return true;}}catch(e){}
  try{const ta=document.createElement("textarea");ta.value=t;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;opacity:0";document.body.appendChild(ta);ta.focus();ta.select();ta.setSelectionRange(0,t.length);const ok=document.execCommand("copy");ta.remove();return ok;}catch(e){return false;}
}
let cmText="",cmName="",cmBack=null;
async function openCopy(title,text,file,back){
  cmText=text;cmName=file;cmBack=back||null;
  $("cmT").textContent=title;$("cmX").value=text;$("cm").hidden=false;document.body.style.overflow="hidden";
  const ok=await copyText(text);
  $("cmS").textContent=ok?"Copiado. Si al pegar en Tasker no aparece nada, pulsa «Seleccionar todo» y luego mantén pulsado el texto y elige Copiar.":"Tu navegador no deja copiar automáticamente. Pulsa «Seleccionar todo», mantén pulsado el texto y elige Copiar.";
  $("cmSel").focus();
}
function closeCopy(){$("cm").hidden=true;document.body.style.overflow="";if(cmBack)cmBack.focus();}
on("cmSel","click",async()=>{const x=$("cmX");x.focus();x.select();x.setSelectionRange(0,x.value.length);const ok=await copyText(cmText);x.focus();x.select();x.setSelectionRange(0,x.value.length);$("cmS").textContent=ok?"Copiado y seleccionado. Si aun así no se pega, mantén pulsado el texto y elige Copiar.":"Texto seleccionado: mantén pulsado y elige Copiar.";});
on("cmDl","click",async()=>{let dl=null;try{dl=await claude.use("downloads");}catch(e){}if(!dl){$("cmS").textContent="La descarga no está disponible aquí.";return;}try{await dl.save({filename:cmName,data:cmText});$("cmS").textContent="Descargado como "+cmName+".";}catch(e){$("cmS").textContent="No se pudo descargar.";}});
on("cmC","click",closeCopy);
on("cm","click",e=>{if(e.target.id==="cm")closeCopy();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("cm").hidden)closeCopy();});
async function copy(txt,okId){const ok=await copyText(txt);if(ok){$(okId).textContent="Copiado";setTimeout(()=>{$(okId).textContent="";},3000);}else openCopy("Copiar a mano",txt,"plan-tai.txt",document.activeElement);}
on("copyMsg","click",()=>copy($("msg").textContent,"copyMsgOk"));
on("copyTk","click",e=>{const sc=tasker();S.copied=hash(sc);save();renderTk();openCopy("Script de la mañana (tarea Plan TAI)",sc,"plan-tai-manana.txt",e.currentTarget);});
function avScript(){const a=AV();return "/* Plan TAI · avisos al desbloquear el móvil en horario de estudio */\n/* Crea las variables mostrar (si/no), aviso, ventana (aviso + contador), motivo y hoy para las acciones siguientes. */\nvar PLAN = "+JSON.stringify(P())+";\nvar AVISOS = "+JSON.stringify(a.frases)+";\nvar SIN_ANKI = "+(a.sinAnki?"true":"false")+";\n"+whatsappHoy.toString()+"\n"+avisoMovil.toString()+"\n"+contarUso.toString()+"\nvar PRUEBA = "+(a.prueba?"true":"false")+";\nvar hoy = (function(){ var d = new Date(), p = function(n){ return (n < 10 ? \"0\" : \"\") + n; }; return d.getFullYear() + \"-\" + p(d.getMonth() + 1) + \"-\" + p(d.getDate()); })();\nvar PAUSADO = (typeof global === \"function\") && global(\"AVISOPAUSA\") === hoy;\nvar NFC = (typeof global === \"function\") && global(\"ESTUDIANDO\") === \"si\" && global(\"ESTFECHA\") === hoy;\nvar R = PAUSADO ? {aviso: \"\", dentro: false, motivo: \"Avisos parados (He finalizado por ahora o tarjeta NFC).\"} : avisoMovil(PLAN, AVISOS, SIN_ANKI, new Date(), whatsappHoy(new Date()), PRUEBA || NFC);\nif (NFC && !PAUSADO && !PRUEBA) R.motivo = \"Sesión de estudio iniciada con la tarjeta NFC.\";\nvar USO = contarUso(R.dentro, new Date());\nvar aviso = R.aviso;\nvar motivo = R.motivo;\nvar ventana = aviso ? aviso + (USO ? \"\\n\\n\" + USO : \"\") : \"\";\nvar mostrar = aviso ? \"si\" : \"no\";\n";}
function fillAv(){if(!$("avFr"))return;const a=AV();$("avFr").value=a.frases.join("\n");$("avAnki").checked=!!a.sinAnki;$("avPr").checked=!!a.prueba;}
function renderAv(){
  const w=$("avWarn"),h=hash(avScript()),a0=AV();
  if(S.copiedAv&&S.copiedAv!==h){w.hidden=false;w.textContent="Has cambiado el plan o los avisos. Vuelve a copiar el script de avisos y pégalo en Tasker.";}
  else if(a0.prueba){w.hidden=false;w.textContent="Modo prueba activado: el script avisará siempre que desbloquees. Cuando acabes de probar, desactívalo, guarda y vuelve a copiar el script.";}
  else w.hidden=true;
  const e=P()[todayISO()],a=AV();
  if(Array.isArray(e)&&e.length){const r=e.filter(x=>!(a.sinAnki&&/anki/i.test(x[1]))).map(x=>x[0]);$("avHoy").textContent=r.length?"Hoy avisaría en estas franjas: "+r.join(", ")+".":"Hoy no avisaría.";}
  else $("avHoy").textContent="Hoy no avisaría: no hay tareas en el plan.";
}
on("avf","submit",e=>{e.preventDefault();S.av={frases:lines($("avFr").value),sinAnki:$("avAnki").checked,prueba:$("avPr").checked};save();renderAv();$("avOk").textContent="Guardado";setTimeout(()=>{$("avOk").textContent="";},2500);});
on("copyAv","click",e=>{const sc=avScript();S.copiedAv=hash(sc);save();renderAv();openCopy("Script de avisos (tarea Aviso móvil)",sc,"plan-tai-avisos.txt",e.currentTarget);});
function waScript(){return "/* Plan TAI · guarda a qué hora leer mañana el WhatsApp de la oposición */\n/* Va después del selector de hora, que deja la hora elegida en %input. */\nvar p = function(n){ n = +n; return (n < 10 ? \"0\" : \"\") + n; };\nvar h = String(typeof input !== \"undefined\" ? input : \"\").match(/(\\d{1,2})\\D(\\d{2})/);\nif (h) {\n  var d = new Date(); d.setDate(d.getDate() + 1);\n  var hora = p(h[1]) + \":\" + h[2];\n  setGlobal(\"WAFECHA\", d.getFullYear() + \"-\" + p(d.getMonth() + 1) + \"-\" + p(d.getDate()));\n  setGlobal(\"WAHORA\", hora);\n  flash(\"Apuntado: mañana leer el WhatsApp a las \" + hora);\n} else {\n  flash(\"No he entendido la hora. Vuelve a lanzar la tarea.\");\n}\n";}
on("copyWa","click",e=>{openCopy("Script de la noche (tarea WhatsApp mañana)",waScript(),"plan-tai-whatsapp.txt",e.currentTarget);});
function offScript(){return "/* Plan TAI · suma el tiempo de uso del móvil al apagar la pantalla */\nfunction g(n){ var v = global(n); return (v === undefined || v === null || String(v).charAt(0) === \"%\") ? \"\" : String(v); }\nvar p = function(n){ return (n < 10 ? \"0\" : \"\") + n; };\nvar d = new Date();\nvar hoyK = d.getFullYear() + \"-\" + p(d.getMonth() + 1) + \"-\" + p(d.getDate());\nvar desde = g(\"MOVILDESDE\");\nif (desde) {\n  if (g(\"MOVILFECHA\") === hoyK) {\n    var s = +(g(\"MOVILSEG\") || 0) + Math.max(0, Math.round((d.getTime() - (+desde)) / 1000));\n    setGlobal(\"MOVILSEG\", String(s));\n  }\n  setGlobal(\"MOVILDESDE\", \"\");\n}\n";}
on("copyOff","click",e=>openCopy("Script de pantalla apagada (tarea Uso móvil)",offScript(),"plan-tai-pantalla-apagada.txt",e.currentTarget));
function nfcScript(){const a=AV();return "/* Plan TAI · tarjeta NFC: empieza o termina la sesión de estudio */\n/* Crea las variables accion (empezar/parar) y nfc_texto para las acciones siguientes. */\nvar PLAN = "+JSON.stringify(P())+";\nvar SIN_ANKI = "+(a.sinAnki?"true":"false")+";\n"+avisoMovil.toString()+"\n"+tarjetaNFC.toString()+"\nvar T = tarjetaNFC(PLAN, SIN_ANKI, new Date());\nvar accion = T.accion;\nvar nfc_texto = T.texto;\n";}
function renderNfc(){const w=$("nfcWarn");if(!w)return;if(S.copiedNfc&&S.copiedNfc!==hash(nfcScript())){w.hidden=false;w.textContent="Has cambiado el plan. Vuelve a copiar el script de la tarjeta NFC y pégalo en Tasker.";}else w.hidden=true;}
on("copyNfc","click",e=>{const sc=nfcScript();S.copiedNfc=hash(sc);save();renderNfc();openCopy("Script de la tarjeta NFC (tarea Tarjeta estudio)",sc,"plan-tai-nfc.txt",e.currentTarget);});
function hash(t){let h=0;for(let i=0;i<t.length;i++){h=(h*31+t.charCodeAt(i))|0;}return String(h);}
function lines(v){return v.split("\n").map(x=>x.trim()).filter(Boolean);}
function fillTxt(){if(!$("tSal"))return;const t=T();$("tSal").value=t.saludo;$("tLXV").value=t.lxv.join("\n");$("tMJ").value=t.mj.join("\n");$("tSAB").value=t.sab.join("\n");$("tDes").value=t.descanso.join("\n");$("tCie").value=t.cierre;}
on("txtf","submit",e=>{e.preventDefault();S.msg={saludo:$("tSal").value.trim(),lxv:lines($("tLXV").value),mj:lines($("tMJ").value),sab:lines($("tSAB").value),descanso:lines($("tDes").value),cierre:$("tCie").value.trim()};save();renderDay();renderTk();$("tOk").textContent="Guardado";setTimeout(()=>{$("tOk").textContent="";},2500);});
on("tRes","click",()=>{delete S.msg;save();fillTxt();renderDay();renderTk();$("tOk").textContent="Textos originales restaurados";setTimeout(()=>{$("tOk").textContent="";},2500);});
const TGK="planTAI-tg";let TG={tok:"",id:""};try{TG=JSON.parse(localStorage.getItem(TGK))||TG;}catch(e){}
if($("tgTok")){$("tgTok").value=TG.tok||"";$("tgId").value=TG.id||"";}
["tgTok","tgId"].forEach(id=>on(id,"input",()=>{TG={tok:$("tgTok").value.trim(),id:$("tgId").value.trim()};try{localStorage.setItem(TGK,JSON.stringify(TG));}catch(e){}renderTg();}));
function tgVals(){const tok=TG.tok||"<TOKEN>",id=TG.id||"<TU_ID>";return[["Método","POST"],["URL","https://api.telegram.org/bot"+tok+"/sendMessage"],["Cabeceras","Content-Type:application/json"],["Cuerpo",'{"chat_id":"'+id+'","text":%mensaje_json}'],["Prueba (navegador)","https://api.telegram.org/bot"+tok+"/sendMessage?chat_id="+id+"&text=Hola"]];}
function renderTg(){const v=tgVals();$("tgOut").innerHTML='<div class="tg">'+v.map((r,i)=>'<div><b>'+esc(r[0])+'</b><code>'+esc(r[1])+'</code><button data-tg="'+i+'">Copiar</button></div>').join("")+'</div>'+((TG.tok&&TG.id)?'<p class="row"><a href="'+esc(v[4][1])+'" target="_blank" rel="noopener" style="color:inherit;font-weight:600">Enviar mensaje de prueba a Telegram</a></p>':'');}
on("tgOut","click",async e=>{const b=e.target.closest("[data-tg]");if(!b)return;const r=tgVals()[+b.dataset.tg];const ok=await copyText(r[1]);if(ok){b.textContent="Copiado";setTimeout(()=>{b.textContent="Copiar";},2000);}else openCopy(r[0],r[1],"telegram.txt",b);});

function bkMsg(html){$("bkMsg").innerHTML=html;}
on("exp","click",async()=>{
  const data=JSON.stringify({app:"plan-tai",version:1,exportado:new Date().toISOString(),estado:S},null,2);
  const name="plan-tai-progreso-"+todayISO()+".json";
  let dl=null;try{dl=await claude.use("downloads");}catch(e){}
  if(dl){try{await dl.save({filename:name,data});bkMsg("Copia exportada: "+esc(name));return;}catch(e){}}
  if(await copyText(data)){bkMsg("No se pudo descargar el archivo, así que he copiado la copia al portapapeles. Pégala en un archivo .json para guardarla.");}
  else openCopy("Copia de seguridad",data,name,$("exp"));
});
let prevState=null;
on("imp","change",async e=>{
  const f=e.target.files&&e.target.files[0];e.target.value="";
  if(!f)return;
  try{
    const o=JSON.parse(await f.text());
    const ns=sanitize(o&&o.estado?o.estado:o);
    if(!ns)throw 0;
    prevState=JSON.parse(JSON.stringify(S));S=ns;save();render();
    bkMsg('Progreso importado de «'+esc(f.name)+'». <button id="impUndo" style="margin-left:8px">Deshacer</button>');
  }catch(err){bkMsg("Ese archivo no es una copia válida de Plan TAI.");}
});
on("bkMsg","click",e=>{if(e.target.id==="impUndo"&&prevState){S=prevState;prevState=null;save();render();bkMsg("Importación deshecha.");}});

render();
note("Guardado solo en este dispositivo. Usa la copia de seguridad para pasarlo a otro.");

}
