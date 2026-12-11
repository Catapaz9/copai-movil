/* CopAI móvil (MVP de demostración). Sin servidor, sin llamadas externas y sin modelos: muestra datos ficticios.
   Real: navegación, búsqueda, aprobar/recordar (se guarda en este teléfono) y grabar con el micrófono.
   Simulado: las conversaciones, sus transcripciones y sus informes son ejemplos escritos a mano. */
(() => {
  "use strict";
  const D = window.COPAI, T = window.COPAI_TEMA;
  const $ = (s) => document.querySelector(s);
  const h = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const plano = (x) => x.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const grab = (id) => D.grabaciones.find((g) => g.id === id);
  const dicho = (id) => { for (const g of D.grabaciones) { const d = g.dichos.find((x) => x.id === id); if (d) return { ...d, g }; } };

  /* --- Lo que cambia la persona, guardado solo en este teléfono --- */
  const CLAVE = "copai-mvp-1", NUEVO = () => ({ compromisos: {}, memoria: {}, hechas: {}, color_tema: "", fondo_tema: "noche" });
  let E = NUEVO();
  try { E = { ...E, ...JSON.parse(localStorage.getItem(CLAVE) || "{}") }; } catch { /* sin almacenamiento: dura hasta cerrar */ }
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch { /* igual */ } };

  function tema() {
    const fondo = T.fondos[E.fondo_tema] ? E.fondo_tema : "noche", color = T.colores[E.color_tema] ? E.color_tema : T.predeterminado;
    for (const [k, v] of Object.entries(T.fondos[fondo].valores[color])) document.documentElement.style.setProperty(`--${k}`, v);
    $('meta[name="theme-color"]').content = T.fondos[fondo].valores[color].ventana;
  }

  /* --- Piezas --- */
  const TRAZO = {
    inicio: '<path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/>', micro: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    informe: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>', mas: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
    charla: '<path d="M4 5h16v11h-9l-4 4v-4H4z"/><path d="M8 9h8M8 12h5"/>', libro: '<path d="M6 3h13v18H6a2 2 0 0 1 0-4h13"/><path d="M4 19V5a2 2 0 0 1 2-2"/>',
    tarea: '<path d="M4 4h16v16H4z"/><path d="M8 12l3 3 5-6"/>', persona: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    huella: '<ellipse cx="12" cy="16" rx="4.6" ry="4"/><circle cx="5" cy="10.500" r="1.700"/><circle cx="9.500" cy="6" r="1.700"/><circle cx="14.500" cy="6" r="1.700"/><circle cx="19" cy="10.500" r="1.700"/>',
    salud: '<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.500A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z"/>', fecha: '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',
    nota: '<path d="M5 4h14v11l-5 5H5z"/><path d="M14 20v-5h5"/>', alerta: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.1"/>', lupa: '<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5"/>',
    color: '<circle cx="12" cy="12" r="9"/><circle cx="8.500" cy="10" r="1"/><circle cx="12" cy="7.500" r="1"/><circle cx="15.500" cy="10" r="1"/>', bajar: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', parar: '<path d="M7 7h10v10H7z"/>',
  };
  const ic = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${TRAZO[n]}</svg>`;
  const sello = (n, c = "") => `<span class="sello ${c}">${ic(n)}</span>`;
  const chip = (t, c = "lavanda", si = false) => `<span class="chip ${c} ${si ? "si" : ""}">${h(t)}</span>`;
  const ejemplo = () => `<span class="chip gris liso">Ejemplo</span>`;
  const cabeza = (titulo, frase, volver, texto) => `${volver ? `<a class="volver" href="${volver}">←&nbsp; ${h(texto)}</a>` : ""}
    <h1 class="${titulo.length > 22 ? "largo" : ""}">${h(titulo)}</h1><p class="frase">${h(frase)}</p><div class="raya"></div>`;
  const pestañas = (lista, actual) => `<div class="pestañas">${lista.map(([clave, texto, ruta, n]) =>
    `<a href="${ruta}" ${clave === actual ? 'class="activa" aria-current="true"' : ""}>${texto}${n ? `<span class="n">${n}</span>` : ""}</a>`).join("")}</div>`;
  const marcas = (ids) => ids.length ? `<span class="marcas">${ids.map((i) => `<button data-a="evidencia" data-id="${i}" aria-label="Ver evidencia en ${dicho(i).t}">${dicho(i).t}</button>`).join("")}</span>` : "";
  const avatar = (q, g) => `<span class="avatar ${!q ? "nadie" : g.personas.indexOf(q) % 2 ? "otro" : ""}">${h(q ? q[0] : "?")}</span>`;
  const vacio = (t) => `<p class="vacio meta">${h(t)}</p>`;

  const pendientes = () => D.compromisos.filter((p) => !E.compromisos[p.id]);
  const porRecordar = () => D.memoria.filter((x) => !x.guardado && !E.memoria[x.id]);
  const recuerdos = () => D.memoria.filter((x) => x.guardado || E.memoria[x.id] === "si");
  const tareas = () => [...D.tareas, ...D.compromisos.filter((p) => E.compromisos[p.id] === "si").map((p) => ({ id: p.id, texto: p.tarea, cuando: p.cuando, area: "proyectos", de: p.d }))];
  const infColor = (i) => !i ? "gris" : i.estado === "Revisado" ? "menta" : "atencion";

  const tarjetaGrabacion = (g) => `<article class="tarjeta ${g.informe ? "rosa" : ""}"><div class="fila">${sello("micro", g.informe ? "rosa" : "lavanda")}<div class="crece"><h2 class="titulo">${h(g.titulo)}</h2>
    <p class="meta">${g.fecha} · ${g.hora} · ${g.duracion}</p></div></div>
    <div class="chips s3">${chip("Transcrita", "menta", true)}${chip(g.informe ? `Informe ${g.informe.estado.toLowerCase()}` : "Sin informe", infColor(g.informe), g.informe?.estado === "Revisado")}${ejemplo()}</div>
    <div class="botones"><a class="boton ${g.informe ? "" : "principal"}" href="#grabacion/${g.id}/transcripcion">Transcripción</a>${g.informe ? `<a class="boton principal" href="#grabacion/${g.id}/informe">Informe</a>` : ""}</div></article>`;

  const tarjetaTarea = (t) => { const a = D.areas.find((x) => x.id === t.area), rgb = a.color.match(/\w\w/g).map((x) => parseInt(x, 16)).join(",");
    return `<div class="tarjeta lisa tarea fila ${E.hechas[t.id] ? "hecha" : ""}" style="--c:${rgb}"><button class="circulo" data-a="hecha" data-id="${t.id}" aria-label="Completar: ${h(t.texto)}" aria-pressed="${!!E.hechas[t.id]}"></button>
      <div class="crece"><p class="titulo">${h(t.texto)}</p><p class="meta">${t.cuando}${t.de ? " · Desde Compromisos" : ""}</p></div><span class="chip liso">${a.nombre}</span></div>`; };

  /* --- Pantallas --- */
  const P = {
    inicio() {
      const g = D.grabaciones[0], n = pendientes().length, informes = D.grabaciones.filter((x) => x.informe).length, t = tareas().filter((x) => !E.hechas[x.id]);
      return `${cabeza("Mi espacio", "Lo que conversaste, claro y con su fuente.")}
        <article class="tarjeta rosa"><div class="fila entre"><p class="meta">Última conversación</p>${ejemplo()}</div><h2 class="titulo s2">${h(g.titulo)}</h2><p class="meta">${g.fecha} · ${g.duracion} · ${g.personas.join(" y ")}</p>
          <div class="pasos"><span class="si">Grabada</span><span class="si">Transcrita</span><span class="si">Informe revisado</span></div>
          <div class="botones"><a class="boton principal" href="#grabacion/${g.id}/informe">Ver informe</a><a class="boton" href="#grabacion/${g.id}/transcripcion">Transcripción</a></div></article>
        <div class="cifras"><a class="tarjeta lavanda" href="#grabaciones"><b>${D.grabaciones.length + mias.length}</b><span class="meta">Grabaciones</span></a><a class="tarjeta rosa" href="#informes"><b>${informes}</b><span class="meta">Informes</span></a><a class="tarjeta menta" href="#compromisos"><b>${n}</b><span class="meta">Por revisar</span></a></div>
        <h2 class="sec">Próximas tareas<a href="#tareas/todas">Ver todas →</a></h2>${t.slice(0, 3).map(tarjetaTarea).join("") || vacio("No hay tareas pendientes.")}`;
    },

    grabaciones() {
      return `${cabeza("Grabaciones", "Graba, lee lo que se dijo y revisa su informe.")}
        <section class="tarjeta lisa"><div class="fila">${sello("micro", "rosa")}<div class="crece"><h2 class="titulo">Nueva grabación</h2><p class="meta">Con permiso de quienes participan</p></div>
          <button class="boton principal" data-a="grabar" ${rec ? "disabled" : ""}>Grabar</button></div></section>
        ${mias.length ? `<h2 class="sec">En este teléfono</h2>${mias.map((m) => `<article class="tarjeta menta"><div class="fila">${sello("micro", "menta")}<div class="crece"><h3 class="titulo">${h(m.nombre)}</h3><p class="meta">${m.hora} · ${m.duracion}</p></div></div>
          <div class="chips s3">${chip("Grabación real", "menta", true)}${chip("Sin transcribir", "gris")}</div><audio controls preload="metadata" src="${m.url}"></audio><p class="meta s2">Se borra al cerrar la app. La versión móvil todavía no transcribe.</p>
          <div class="botones"><button class="boton borrar" data-a="borrar" data-id="${m.id}">Eliminar</button></div></article>`).join("")}` : ""}
        <h2 class="sec">Anteriores</h2>${D.grabaciones.map(tarjetaGrabacion).join("")}<p class="nota">Los ejemplos son ficticios y no tienen audio.</p>`;
    },

    grabacion(id, parte = "transcripcion", marcado) {
      const g = grab(id); if (!g) return P.grabaciones();
      const cabecera = cabeza(parte === "informe" && g.informe ? g.informe.titulo : g.titulo, `${g.tipo} · ${g.fecha} · ${g.duracion}`, parte === "informe" ? "#informes" : "#grabaciones", parte === "informe" ? "Informes" : "Grabaciones");
      const tabs = pestañas([["transcripcion", "Transcripción", `#grabacion/${id}/transcripcion`], ["informe", "Informe", `#grabacion/${id}/informe`]], parte);
      if (parte === "informe") {
        if (!g.informe) return `${cabecera}${tabs}<section class="tarjeta lisa"><h2 class="titulo">Todavía no hay informe</h2><p class="s2 texto">Esta conversación ya está transcrita. Los informes se redactan en CopAI para Windows, con modelos que funcionan en tu equipo.</p></section>`;
        const de = D.compromisos.filter((p) => p.g === id).length, recuerda = D.memoria.filter((x) => x.g === id).length;
        return `${cabecera}${tabs}<div class="chips">${chip(g.informe.estado, infColor(g.informe), g.informe.estado === "Revisado")}${chip("Ejemplo escrito a mano", "gris")}</div><div class="s3"></div>
          <article class="informe">${g.informe.secciones.map((s) => `<section class="tarjeta lisa ${s.revisar ? "atencion" : s.titulo.startsWith("Decisiones") ? "menta" : "lavanda"}"><h2>${h(s.titulo)}</h2>
            ${(s.parrafos || []).map(([t, f, sub]) => `<div class="parte">${sub ? `<h3>${h(sub)}</h3>` : ""}<p>${h(t)}</p>${marcas(f)}</div>`).join("")}
            ${s.lista ? `<ul>${s.lista.map(([t, f]) => `<li class="parte">${h(t)}<br>${marcas(f)}</li>`).join("")}</ul>` : ""}</section>`).join("")}</article>
          <p class="nota">Toca un minuto para ver la frase original.</p>
          ${recuerda ? `<h2 class="sec">De esta conversación</h2><div class="botones"><a class="boton" href="#compromisos">${ic("charla")}${de} compromisos</a><a class="boton" href="#memoria/buscar">${ic("libro")}${recuerda} en memoria</a></div>` : ""}`;
      }
      const dudas = g.dichos.filter((d) => d.duda).length;
      return `${cabecera}${tabs}<div class="chips">${g.personas.map((p) => `<span class="chip liso lavanda">${h(p)}</span>`).join("")}${dudas ? chip(`${dudas} por revisar`, "atencion") : ""}${ejemplo()}</div><div class="s3"></div>
        <section class="tarjeta lisa" style="padding:6px">${g.dichos.map((d) => `<div class="dicho ${d.duda ? "duda" : ""} ${d.id === marcado ? "marcado" : ""}" id="d-${d.id}">${avatar(d.quien, g)}<div style="flex:1;min-width:0"><div class="fila"><span class="quien">${h(d.quien || "Sin identificar")}</span><time>${d.t}</time></div>
          <p>${h(d.texto)}</p>${d.duda ? `<p class="aviso">○ ${h(d.duda)}</p>` : ""}${d.antes ? `<p class="corregido">✓ Corregido. Antes: <s>${h(d.antes)}</s></p>` : ""}</div></div>`).join("")}</section>`;
    },

    informes() {
      return `${cabeza("Informes", "Desarrollados por temas y siempre con su evidencia.")}${D.grabaciones.filter((g) => g.informe).map((g) => `<a class="tarjeta rosa" href="#grabacion/${g.id}/informe"><div class="fila">${sello("informe", "rosa")}<div class="crece"><h2 class="titulo">${h(g.informe.titulo)}</h2><p class="meta">${g.tipo} · ${g.fecha}</p></div></div>
        <p class="s3 texto">${h(g.informe.secciones[1].parrafos[0][0])}</p><div class="chips s3">${chip(g.informe.estado, infColor(g.informe), g.informe.estado === "Revisado")}${ejemplo()}</div></a>`).join("")}
        <h2 class="sec">Sin informe</h2>${D.grabaciones.filter((g) => !g.informe).map((g) => `<a class="tarjeta lisa" href="#grabacion/${g.id}/transcripcion"><div class="fila">${sello("micro")}<div class="crece"><h3 class="titulo">${h(g.titulo)}</h3><p class="meta">${g.fecha} · Ya transcrita</p></div></div></a>`).join("")}`;
    },

    mas() {
      const fila = ([r, i, c, t, s, n]) => `<a class="tarjeta lisa tarea fila ${c}" href="${r}">${sello(i, c)}<div class="crece"><h2 class="titulo">${t}</h2><p class="meta">${s}</p></div>${n ? `<span class="n">${n}</span>` : ""}</a>`;
      return `${cabeza("Más", "El resto de tu CopAI.")}${[["#compromisos", "charla", "lavanda", "Compromisos", "Nada es tarea sin tu aprobación", pendientes().length], ["#memoria/buscar", "libro", "azul", "Memoria", "Lo que elegiste recordar", porRecordar().length],
        ["#tareas/todas", "tarea", "rosa", "Tareas", "Todo lo pendiente"], ["#mascotas", "huella", "menta", "Mascotas", "Sus fichas y contactos"], ["#perfil/perfil", "persona", "azul", "Mi perfil", "Tu información"], ["#apariencia", "color", "rosa", "Apariencia", "Los temas de CopAI"]].map(fila).join("")}
        <h2 class="sec">Esta app</h2><section class="tarjeta lisa"><div class="fila"><img class="mascota" src="${T.archivos["fotos/perrito.png"] || "fotos/perrito.png"}" alt=""><div class="crece"><p class="titulo">Demostración de CopAI</p><p class="meta">Todos los datos son ficticios</p></div></div>
        <div class="chips s3" id="estado-red">${chip("Comprobando…", "gris")}</div>
        <div class="botones">${instalar ? `<button class="boton principal" data-a="instalar">${ic("bajar")}Instalar CopAI</button>` : ""}<button class="boton" data-a="reiniciar">Reiniciar demostración</button></div></section>`;
    },

    compromisos() {
      const color = { Revisable: "menta", "Necesita aclaración": "atencion", Descartable: "gris" };
      const listo = D.compromisos.filter((p) => E.compromisos[p.id]);
      return `${cabeza("Compromisos", "Nada se convierte en tarea sin tu aprobación.", "#mas", "Más")}${pendientes().map((p) => { const d = dicho(p.d), doble = p.duplicada && E.compromisos[p.duplicada] !== "no";
        return `<article class="tarjeta ${color[p.estado]}"><div class="chips">${chip(p.estado, color[p.estado])}${doble ? chip("¿Duplicado?", "atencion") : ""}</div><h2 class="titulo s3">${h(p.texto)}</h2><p class="meta s1">${p.origen}${p.nota ? `. ${h(p.nota)}` : ""}</p>
          <div class="fila s3">${avatar(d.quien, d.g)}<p class="meta">${h(d.quien)} · ${h(d.g.titulo)} · min ${d.t}</p></div>
          <div class="botones">${p.tarea ? `<button class="boton principal" data-a="aprobar" data-id="${p.id}">Aprobar</button>` : ""}<button class="boton" data-a="evidencia" data-id="${p.d}">Ver evidencia</button><button class="boton borrar" data-a="rechazar" data-id="${p.id}">Rechazar</button></div></article>`; }).join("") || vacio("Todo revisado.")}
        ${listo.length ? `<h2 class="sec">Decididos</h2>${listo.map((p) => `<div class="tarjeta lisa tarea fila"><div class="crece"><p class="titulo">${h(p.tarea || p.texto)}</p><p class="meta">${E.compromisos[p.id] === "si" ? "Aprobado · Ya está en Tareas" : "Rechazado"}</p></div><button class="boton" data-a="deshacer" data-id="${p.id}">Deshacer</button></div>`).join("")}` : ""}`;
    },

    memoria(parte = "buscar", consulta = "") {
      const color = { "Decisión confirmada": ["menta", 1], "Hecho respaldado": ["lavanda", 1], "Compromiso dicho": ["menta", 1], Propuesta: ["lavanda"], "Información incierta": ["atencion"], Ejemplo: ["gris"] };
      const tarjeta = (x, botones) => { const d = dicho(x.d), [c, si] = color[x.tipo]; return `<article class="tarjeta ${c}"><div class="chips">${chip(x.tipo, c, si)}</div><h2 class="titulo s3">${h(x.texto)}</h2>${x.nota ? `<p class="meta s1">${h(x.nota)}</p>` : ""}<p class="meta s2">${h(d.quien)} · ${h(d.g.titulo)} · ${d.g.fecha} · min ${d.t}</p><div class="botones">${botones(x)}</div></article>`; };
      const ev = (x) => `<button class="boton" data-a="evidencia" data-id="${x.d}">Ver evidencia</button>`;
      const frases = { buscar: "Lo que elegiste recordar, con su fuente.", aprobar: "Nada se guarda hasta que pulses «Recordar».", revisar: "CopAI no decide cuál es correcto." };
      const arriba = cabeza("Memoria", frases[parte], "#mas", "Más") + pestañas([["buscar", "Buscar", "#memoria/buscar"], ["aprobar", "Por aprobar", "#memoria/aprobar", porRecordar().length], ["revisar", "Para revisar", "#memoria/revisar"]], parte);
      if (parte === "aprobar") return arriba + (porRecordar().map((x) => tarjeta(x, (y) => `<button class="boton principal" data-a="recordar" data-id="${y.id}">Recordar</button>${ev(y)}<button class="boton borrar" data-a="olvidar" data-id="${y.id}">No recordar</button>`)).join("") || vacio("No hay nada por aprobar."));
      if (parte === "revisar") return `${arriba}<article class="tarjeta atencion"><div class="chips">${chip("Posible diferencia", "atencion")}</div><h2 class="titulo s3">${D.diferencia.motivo}</h2>${["a", "b"].map((k) => { const x = D.memoria.find((y) => y.id === D.diferencia[k]), d = dicho(x.d); return `<button class="caja s3" style="width:100%" data-a="evidencia" data-id="${x.d}"><p>«${h(x.texto)}»</p><p class="meta">${d.quien} · ${d.g.fecha} · min ${d.t}</p></button>`; }).join("")}</article>`;
      const palabras = plano(consulta).split(/\W+/).filter((w) => w.length > 2);
      const hallados = recuerdos().filter((x) => palabras.every((w) => plano(`${x.texto} ${x.tipo} ${dicho(x.d).g.titulo}`).includes(w)));
      return `${arriba}<form class="buscar" data-f="buscar">${ic("lupa")}<input name="q" type="search" enterkeyhint="search" autocomplete="off" placeholder="Buscar por palabras" aria-label="Buscar en la memoria" value="${h(consulta)}"><button class="boton principal">Buscar</button></form>
        ${hallados.map((x) => tarjeta(x, ev)).join("") || vacio("No encontré información suficiente.")}`;
    },

    tareas(filtro = "todas") {
      const t = tareas().filter((x) => filtro === "todas" || x.area === filtro);
      return `${cabeza("Tareas", "Todo lo pendiente, en un solo lugar.", "#mas", "Más")}${pestañas([["todas", "Todas", "#tareas/todas", tareas().length], ...D.areas.map((a) => [a.id, a.nombre, `#tareas/${a.id}`])], filtro)}${t.map(tarjetaTarea).join("") || vacio("No hay tareas aquí.")}`;
    },

    mascotas() {
      return `${cabeza("Mis mascotas", "Cada una con su ficha y sus contactos.", "#mas", "Más")}${D.mascotas.map((x) => `<a class="tarjeta menta fila" href="#mascota/${x.id}/perfil" style="display:flex"><img class="foto" src="${T.archivos[x.foto] || x.foto}" alt=""><div class="crece"><h2 class="titulo">${h(x.nombre)}</h2><p class="meta">${h(x.detalle.join(" · "))}</p></div></a>`).join("")}`;
    },
    mascota(id, parte = "perfil") { const x = D.mascotas.find((y) => y.id === id); return x ? ficha(x, parte, `#mascota/${id}`, "#mascotas", "Mis mascotas", "Exámenes", "menta") : P.mascotas(); },
    perfil(parte = "perfil") { return ficha(D.perfil, parte, "#perfil", "#mas", "Más", "Documentos", "azul"); },

    apariencia() {
      const fondo = T.fondos[E.fondo_tema] ? E.fondo_tema : "noche", color = T.colores[E.color_tema] ? E.color_tema : T.predeterminado;
      const puntos = (campo, lista, actual) => `<div class="colores">${lista.map(([k, n, c]) => `<button data-a="tema" data-campo="${campo}" data-id="${k}" aria-label="${n}" aria-pressed="${k === actual}" style="--muestra:${c}"></button>`).join("")}</div>`;
      return `${cabeza("Apariencia", "Los mismos temas de CopAI para Windows.", "#mas", "Más")}<section class="tarjeta lisa"><h2 class="titulo">Color</h2><p class="meta">${T.colores[color]}</p>${puntos("color_tema", Object.entries(T.colores).map(([k, n]) => [k, n, k]), color)}
        <h2 class="titulo s4">Fondo</h2><p class="meta">${T.fondos[fondo].nombre}</p>${puntos("fondo_tema", Object.entries(T.fondos).map(([k, f]) => [k, f.nombre, f.muestra]), fondo)}</section>`;
    },
  };

  function ficha(x, parte, ruta, volver, texto, docs, color) {
    const est = { Confirmado: ["menta", 1], "Observación propia": ["lavanda"], "Por verificar": ["atencion"] };
    return `${cabeza(x.nombre === "Alex Ejemplo" ? "Mi perfil" : x.nombre, x.nombre === "Alex Ejemplo" ? "Tu información, ordenada y en tu equipo." : x.detalle.join(" · "), volver, texto)}
      ${pestañas([["perfil", "Perfil"], ["salud", "Salud"], ["examenes", docs], ["contactos", "Contactos"]].map(([k, n]) => [k, n, `${ruta}/${k}`]), parte)}
      ${parte === "perfil" ? `<section class="tarjeta ${color} fila" style="display:flex"><img class="foto ${color === "azul" ? "redonda" : ""}" src="${T.archivos[x.foto] || x.foto}" alt=""><div class="crece"><p class="titulo">${h(x.nombre)}</p><p class="meta">${h(x.detalle.join(" · "))}</p></div></section>` : ""}
      ${(x.paneles[parte] || []).map(([titulo, icono, datos, filas]) => { const c = icono === "alerta" ? "atencion" : color; return `<section class="tarjeta lisa ${c}"><div class="fila">${sello(icono, c)}<h2 class="titulo">${h(titulo)}</h2></div>
        ${datos.length ? `<div class="datos s3">${datos.map(([r, v]) => `<div class="caja ${r ? "" : "ancho"}">${r ? `<span class="meta">${h(r)}</span>` : ""}<b>${h(v || "Sin registrar")}</b></div>`).join("")}</div>` : ""}
        ${filas ? `<div class="s3">${filas.map(([t, s, e]) => `<div class="caja renglon"><div class="crece"><p>${h(t)}</p><p class="meta">${h(s)}</p></div>${e ? chip(e, ...est[e]) : ""}</div>`).join("") || `<p class="meta">Sin registrar.</p>`}</div>` : ""}</section>`; }).join("")}`;
  }

  /* --- Navegación --- */
  const SECCION = { grabaciones: "grabaciones", informes: "informes", inicio: "inicio" };
  let busqueda = "", pantalla = "";
  function mostrar(subir = true) {
    const [nombre, ...resto] = decodeURIComponent(location.hash.slice(1) || "inicio").split("/");
    const ver = Object.hasOwn(P, nombre) ? nombre : "inicio";
    if (ver === "memoria") resto[1] = busqueda;
    $("#vista").innerHTML = P[ver](...resto);
    const seccion = ver === "grabacion" ? (resto[1] === "informe" ? "informes" : "grabaciones") : SECCION[ver] || "mas";
    document.querySelectorAll("nav a").forEach((a) => { const si = a.dataset.s === seccion; a.classList.toggle("activa", si); si ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    const marcado = $(".dicho.marcado"), activa = $(".pestañas .activa");
    if (activa) activa.parentNode.scrollLeft = activa.offsetLeft - (activa.parentNode.clientWidth - activa.offsetWidth) / 2;
    if (marcado) marcado.scrollIntoView({ block: "center" }); else if (subir) scrollTo(0, 0);
    if (ver === "mas") estadoRed();
    pantalla = ver;
  }
  addEventListener("hashchange", () => mostrar());

  let reloj;
  function mensaje(t) { const m = $("#mensaje"); m.textContent = t; m.classList.remove("oculto"); clearTimeout(reloj); reloj = setTimeout(() => m.classList.add("oculto"), 2600); }

  /* Una hoja abajo. Devuelve lo que se eligió ("" si se cerró). */
  function hoja(html, botones, casilla) {
    const d = $("#hoja");
    d.innerHTML = `${html}${casilla ? `<label class="casilla"><input type="checkbox"><span>${casilla}</span></label>` : ""}<div class="botones">${botones.map(([v, t, c]) => `<button class="boton ${c || ""}" value="${v}" ${casilla && c === "principal" ? "disabled" : ""}>${t}</button>`).join("")}</div>`;
    return new Promise((listo) => {
      let valor = "";
      d.onclick = (ev) => { const b = ev.target.closest("button"); if (b) { valor = b.value; d.close(); } else if (ev.target === d) d.close(); };
      d.onchange = (ev) => { const p = d.querySelector(".principal"); if (p) p.disabled = !ev.target.checked; };
      d.onclose = () => listo(valor);
      d.showModal();
    });
  }

  /* --- Grabar de verdad: solo en memoria, solo en este teléfono --- */
  const mias = []; let rec = null, instalar = null;
  const MAXIMO = 10 * 60;
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const aviso = (titulo, t) => hoja(`<h2>${titulo}</h2><p class="texto">${t}</p>`, [["ok", "Entendido", "principal"]]);

  async function grabar() {
    if (rec) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder)
      return aviso("Aquí no se puede grabar", "El navegador solo permite el micrófono con una conexión segura (HTTPS). Puedes seguir viendo los ejemplos.");
    const si = await hoja(`<h2>Antes de grabar</h2><p class="texto">Avisa a todas las personas y pide su acuerdo. El audio queda solo en este teléfono y se borra al cerrar la app.</p>`,
      [["no", "Cancelar"], ["si", "Empezar a grabar", "principal"]], "Ya avisé y todas las personas están de acuerdo");
    if (si !== "si" || rec) return;
    let flujo;
    try { flujo = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (err) {
      return aviso("No se pudo grabar", err.name === "NotAllowedError" ? "No hay permiso para usar el micrófono. Puedes darlo en los ajustes del navegador." : "No se encontró un micrófono disponible.");
    }
    const formato = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm"].find((f) => MediaRecorder.isTypeSupported(f));
    const trozos = [], inicio = Date.now();
    let grabadora;
    try { grabadora = new MediaRecorder(flujo, formato ? { mimeType: formato } : {}); } catch { flujo.getTracks().forEach((p) => p.stop()); return aviso("No se pudo grabar", "Este navegador no admite la grabación."); }
    grabadora.ondataavailable = (ev) => ev.data.size && trozos.push(ev.data);
    grabadora.onstop = () => {
      flujo.getTracks().forEach((p) => p.stop()); clearInterval(rec.cada); rec = null;
      $("#grabando").classList.add("oculto"); document.body.classList.remove("con-grabacion");
      if (!trozos.length) return mensaje("No se grabó nada.");
      mias.unshift({ id: String(inicio), nombre: `Grabación ${mias.length + 1}`, hora: new Date(inicio).toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" }), duracion: mmss((Date.now() - inicio) / 1000), url: URL.createObjectURL(new Blob(trozos, { type: grabadora.mimeType })) });
      location.hash === "#grabaciones" ? mostrar() : (location.hash = "#grabaciones");
      mensaje("Grabación lista. Puedes escucharla aquí.");
    };
    grabadora.start(1000);
    rec = { grabadora, cada: setInterval(() => { const s = (Date.now() - inicio) / 1000; $("#grabando b").textContent = mmss(s); if (s >= MAXIMO) detener(); }, 500) };
    $("#grabando b").textContent = "00:00"; $("#grabando").classList.remove("oculto"); document.body.classList.add("con-grabacion"); mostrar(false);
  }
  const detener = () => { if (rec && rec.grabadora.state !== "inactive") rec.grabadora.stop(); };

  /* --- Acciones --- */
  const cambiar = (que, id, valor, texto) => { valor ? (E[que][id] = valor) : delete E[que][id]; guardar(); mostrar(false); if (texto) mensaje(texto); };
  const A = {
    grabar, detener,
    async evidencia(id) {
      const d = dicho(id), i = d.g.dichos.findIndex((x) => x.id === id), antes = d.g.dichos[i - 1];
      const v = await hoja(`<p class="meta">Evidencia</p><h2>${h(d.quien || "Sin identificar")} · min ${d.t}</h2><p class="meta">${h(d.g.titulo)} · ${d.g.fecha}</p><p class="cita">«${h(d.texto)}»</p>${d.duda ? `<p class="aviso">○ ${h(d.duda)}</p>` : ""}${antes ? `<p class="meta s3">Justo antes, ${h(antes.quien || "sin identificar")}: «${h(antes.texto)}»</p>` : ""}`, [["", "Cerrar"], ["ver", "Ver en la transcripción", "principal"]]);
      if (v === "ver") location.hash = `#grabacion/${d.g.id}/transcripcion/${id}`;
    },
    async aprobar(id) {
      const p = D.compromisos.find((x) => x.id === id), doble = p.duplicada && E.compromisos[p.duplicada] !== "no";
      const v = await hoja(`<h2>Aprobar</h2><p class="texto">Se creará la tarea «${h(p.tarea)}» (${p.cuando.toLowerCase()}).</p><p class="meta s2">${doble ? "Se parece a otra propuesta: revisa que no sea la misma. " : ""}Aprobar no confirma que se haya acordado en la reunión.</p>`, [["", "Cancelar"], ["si", "Crear tarea", "principal"]]);
      if (v) cambiar("compromisos", id, "si", "Tarea creada.");
    },
    rechazar: (id) => cambiar("compromisos", id, "no", "Propuesta rechazada."),
    deshacer: (id) => { delete E.hechas[id]; cambiar("compromisos", id, "", "La propuesta volvió a revisión."); },
    recordar: (id) => cambiar("memoria", id, "si", "Guardado en tu memoria."),
    olvidar: (id) => cambiar("memoria", id, "no", "No se guardó."),
    hecha: (id) => cambiar("hechas", id, !E.hechas[id]),
    async borrar(id) {
      if (await hoja("<h2>Eliminar grabación</h2><p class='texto'>No se puede deshacer.</p>", [["", "Cancelar"], ["si", "Eliminar", "borrar"]])) { const i = mias.findIndex((m) => m.id === id); URL.revokeObjectURL(mias[i].url); mias.splice(i, 1); mostrar(false); }
    },
    tema: (id, b) => { E[b.dataset.campo] = id; guardar(); tema(); mostrar(false); },
    async reiniciar() { if (await hoja("<h2>Reiniciar demostración</h2><p class='texto'>Vuelve todo a como estaba al principio. Tu tema se conserva.</p>", [["", "Cancelar"], ["si", "Reiniciar", "principal"]])) { E = { ...NUEVO(), color_tema: E.color_tema, fondo_tema: E.fondo_tema }; busqueda = ""; guardar(); mostrar(); mensaje("Demostración reiniciada."); } },
    async instalar() { const p = instalar; instalar = null; await p.prompt(); mostrar(false); },
  };
  document.addEventListener("click", (ev) => { const b = ev.target.closest("[data-a]"); if (b) { ev.preventDefault(); A[b.dataset.a](b.dataset.id, b); } });
  document.addEventListener("submit", (ev) => { if (ev.target.dataset.f === "buscar") { ev.preventDefault(); busqueda = new FormData(ev.target).get("q"); mostrar(); } });

  /* --- Instalación y uso sin conexión: se dice solo lo que se comprueba --- */
  async function estadoRed() {
    let chips = "";
    try {
      const copia = window.caches && navigator.serviceWorker?.controller ? await Promise.all(T.lista.map((f) => caches.match(new URL(f, location.href).href, { ignoreSearch: true }))) : [];
      chips = T.unico ? chip("Archivo único: no necesita conexión", "menta", true) : copia.length && copia.every(Boolean) ? chip("Guardada: funciona sin conexión", "menta", true) : chip(isSecureContext ? "Aún no está guardada para usarla sin conexión" : "Sin HTTPS: necesita conexión", "atencion");
    } catch { chips = chip("No se pudo comprobar", "gris"); }
    if (matchMedia("(display-mode: standalone)").matches || navigator.standalone) chips += chip("Instalada", "menta", true);
    if (!navigator.onLine) chips += chip("Sin conexión ahora", "lavanda");
    if ($("#estado-red")) $("#estado-red").innerHTML = chips;
  }
  addEventListener("beforeinstallprompt", (ev) => { ev.preventDefault(); instalar = ev; if (pantalla === "mas") mostrar(false); });
  addEventListener("appinstalled", () => { instalar = null; if (pantalla === "mas") mostrar(false); });
  if (!T.unico && "serviceWorker" in navigator && isSecureContext) navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.serviceWorker?.addEventListener("controllerchange", () => { if (pantalla === "mas") estadoRed(); });

  tema();
  mostrar();
})();
