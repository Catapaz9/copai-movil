/* Datos 100 % ficticios, escritos a mano para la demostración. Ninguna persona, proyecto ni teléfono es real.
   «Proyecto Faro» es la misma historia del MVP de escritorio; la mentoría viene de la demo web anterior. */
window.COPAI = {
  grabaciones: [
    {
      id: "faro1", titulo: "Proyecto Faro, planificación", fecha: "8 dic 2026", hora: "10:00", duracion: "05:02",
      tipo: "Reunión de equipo", personas: ["Ana", "Luis"],
      dichos: [
        { id: "a1", t: "00:12", quien: "Ana", texto: "Repasemos el proyecto Faro. La idea es ayudar a equipos pequeños a no perder lo que conversan." },
        { id: "a2", t: "00:48", quien: "Luis", texto: "El piloto del proyecto Faro dura 4 semanas." },
        { id: "a3", t: "01:10", quien: "Ana", texto: "Empezamos con cinco equipos voluntarios, así podemos acompañarlos de cerca." },
        { id: "a4", t: "01:44", quien: "Luis", texto: "¿Cuándo tendremos el informe del piloto?" },
        { id: "a5", t: "01:50", quien: "Ana", texto: "Te envío el informe del piloto el lunes." },
        { id: "a6", t: "02:30", quien: "Luis", texto: "Podríamos agregar un panel con indicadores de uso." },
        { id: "a7", t: "02:41", quien: "Ana", texto: "Me gusta, pero dejémoslo como idea hasta escuchar a los equipos." },
        { id: "a8", t: "03:25", quien: "Luis", texto: "Voy a preparar las pruebas de seguridad." },
        { id: "a9", t: "03:42", quien: "Ana", texto: "Decidimos usar SQLite para guardar los datos del proyecto Faro.", antes: "Decidimos usar ese culite para guardar los datos del proyecto Faro." },
        { id: "a10", t: "04:00", quien: "Luis", texto: "Creo que el equipo de diseño entrega la maqueta en enero.", duda: "Se dijo con duda." },
        { id: "a11", t: "04:18", quien: "", texto: "…y lo de los permisos, ¿quién lo ve?", duda: "Audio poco claro: no se pudo identificar quién habla." },
        { id: "a12", t: "04:40", quien: "Ana", texto: "Por ejemplo, yo publicaría los avances cada lunes." },
      ],
      informe: {
        titulo: "Planificación del piloto de Faro", estado: "Revisado",
        secciones: [
          { titulo: "Participantes", parrafos: [["Ana y Luis. Sus roles no se mencionan. En un momento habla alguien a quien no se pudo identificar.", ["a11"]]] },
          { titulo: "Resumen", parrafos: [["La conversación preparó el piloto del proyecto Faro, que busca ayudar a equipos pequeños a no perder lo que conversan. Se definió dónde guardar los datos, se asumieron dos tareas y quedó abierta la idea de un panel de indicadores.", ["a1", "a9", "a6"]]] },
          { titulo: "Temas tratados", temas: true, parrafos: [
            ["El piloto durará cuatro semanas y comenzará con cinco equipos voluntarios, un grupo pequeño que permite acompañarlos de cerca. Ana enviará el informe del piloto el lunes.", ["a2", "a3", "a5"], "El piloto"],
            ["Los datos del proyecto se guardarán en SQLite y Luis preparará las pruebas de seguridad. También surgió una pregunta sobre los permisos, sin respuesta en la conversación.", ["a9", "a8", "a11"], "Datos y seguridad"],
            ["Luis planteó un panel con indicadores de uso. Ana mostró interés, pero prefirió dejarlo como idea hasta escuchar a los equipos: no es un acuerdo.", ["a6", "a7"], "Ideas en evaluación"],
          ] },
          { titulo: "Decisiones y acuerdos", lista: [["Guardar los datos del proyecto Faro en SQLite.", ["a9"]]] },
          { titulo: "Pendientes", lista: [["Ana: enviar el informe del piloto el lunes.", ["a5"]], ["Luis: preparar las pruebas de seguridad.", ["a8"]]] },
          { titulo: "Elementos por revisar", revisar: true, lista: [["Entrega de la maqueta en enero: se dijo con duda.", ["a10"]], ["Quién ve los permisos: el audio es poco claro.", ["a11"]]] },
        ],
      },
    },
    {
      id: "faro2", titulo: "Proyecto Faro, seguimiento", fecha: "9 dic 2026", hora: "10:00", duracion: "02:06",
      tipo: "Reunión de equipo", personas: ["Ana", "Luis"],
      dichos: [
        { id: "b1", t: "00:25", quien: "Luis", texto: "¿Al final llega el informe del piloto?" },
        { id: "b2", t: "00:30", quien: "Ana", texto: "Te mando el informe del piloto el lunes." },
        { id: "b3", t: "01:10", quien: "Luis", texto: "El piloto del proyecto Faro dura 6 semanas." },
        { id: "b4", t: "01:24", quien: "Ana", texto: "¿Seguro? Ayer hablamos de cuatro.", duda: "La duración no quedó confirmada." },
      ],
      informe: null,
    },
    {
      id: "cafe", titulo: "Mentoría: plan de la cafetería", fecha: "18 nov 2026", hora: "18:00", duracion: "07:30",
      tipo: "Mentoría", personas: ["Laura Méndez", "Diego Ruiz"],
      dichos: [
        { id: "c1", t: "00:12", quien: "Laura Méndez", texto: "Quiero abrir la cafetería en el barrio universitario y tengo un presupuesto de 12 millones." },
        { id: "c2", t: "00:47", quien: "Diego Ruiz", texto: "Con ese presupuesto te recomiendo arrendar un local pequeño y no comprar todo el equipamiento nuevo." },
        { id: "c3", t: "01:30", quien: "Laura Méndez", texto: "¿Qué precio me sugieres para el café de especialidad?" },
        { id: "c4", t: "01:41", quien: "Diego Ruiz", texto: "Yo partiría con 3.200 pesos y lo revisaría después del primer mes." },
        { id: "c5", t: "02:58", quien: "Laura Méndez", texto: "Pensaba abrir en marzo, pero no estoy segura de tener el permiso municipal a tiempo.", duda: "Se dijo con duda." },
        { id: "c6", t: "03:20", quien: "Diego Ruiz", texto: "Entonces no fijemos marzo todavía; evalúa abril cuando sepas la fecha del permiso." },
        { id: "c7", t: "04:15", quien: "Diego Ruiz", texto: "Antes del viernes 27 envíame tres cotizaciones de máquinas de espresso." },
        { id: "c8", t: "04:31", quien: "Laura Méndez", texto: "Perfecto, te las envío antes del viernes 27." },
        { id: "c9", t: "07:05", quien: "Diego Ruiz", texto: "Nos juntamos de nuevo el martes 1 de diciembre a las 18:00." },
      ],
      informe: {
        titulo: "Plan de apertura de la cafetería", estado: "Por revisar",
        secciones: [
          { titulo: "Participantes", parrafos: [["Laura Méndez y Diego Ruiz.", []]] },
          { titulo: "Resumen", parrafos: [["Laura presentó su plan de abrir una cafetería en el barrio universitario con un presupuesto de 12 millones. Diego recomendó un local pequeño en arriendo, sugirió un precio inicial y propuso esperar el permiso municipal antes de fijar la apertura.", ["c1", "c2", "c4", "c6"]]] },
          { titulo: "Temas tratados", temas: true, parrafos: [
            ["Para cuidar el presupuesto, Diego recomendó arrendar un local pequeño y no comprar todo el equipamiento nuevo.", ["c2"], "Local y equipamiento"],
            ["Diego sugirió partir con 3.200 pesos por el café de especialidad y revisarlo después del primer mes.", ["c4"], "Precio"],
            ["Laura pensaba abrir en marzo, pero no sabe si tendrá el permiso a tiempo. Diego propuso evaluar abril cuando se conozca esa fecha.", ["c5", "c6"], "Apertura"],
          ] },
          { titulo: "Decisiones y acuerdos", lista: [["Próxima reunión: martes 1 de diciembre a las 18:00.", ["c9"]]] },
          { titulo: "Pendientes", lista: [["Laura: enviar tres cotizaciones de máquinas de espresso antes del viernes 27.", ["c7", "c8"]]] },
          { titulo: "Elementos por revisar", revisar: true, lista: [["Mes de apertura: marzo o abril, sin decidir.", ["c5", "c6"]]] },
        ],
      },
    },
  ],

  /* Las mismas propuestas que muestra la bandeja de escritorio con esta conversación. */
  compromisos: [
    { id: "p1", g: "faro1", d: "a5", texto: "Te envío el informe del piloto el lunes.", origen: "Posible tarea", estado: "Revisable", tarea: "Enviar el informe del piloto", cuando: "Lun 14 dic" },
    { id: "p2", g: "faro1", d: "a8", texto: "Voy a preparar las pruebas de seguridad.", origen: "Posible tarea", estado: "Revisable", tarea: "Preparar las pruebas de seguridad", cuando: "Sin fecha" },
    { id: "p3", g: "faro1", d: "a6", texto: "Podríamos agregar un panel con indicadores de uso.", origen: "Sugerencia, no acordada", estado: "Revisable", tarea: "Agregar un panel con indicadores de uso", cuando: "Sin fecha" },
    { id: "p4", g: "faro1", d: "a9", texto: "Decidimos usar SQLite para guardar los datos del proyecto Faro.", origen: "Posible acuerdo", estado: "Necesita aclaración", nota: "La frase no dice una acción pendiente: falta aclarar qué hay que hacer." },
    { id: "p5", g: "faro1", d: "a12", texto: "Por ejemplo, yo publicaría los avances cada lunes.", origen: "Sugerencia, no acordada", estado: "Descartable", nota: "Se dijo dentro de un ejemplo." },
    { id: "p6", g: "faro2", d: "b2", texto: "Te mando el informe del piloto el lunes.", origen: "Posible tarea", estado: "Revisable", duplicada: "p1", tarea: "Enviar el informe del piloto", cuando: "Lun 14 dic" },
  ],

  memoria: [
    { id: "m1", tipo: "Decisión confirmada", g: "faro1", d: "a9", texto: "Decidimos usar SQLite para guardar los datos del proyecto Faro.", guardado: true },
    { id: "m2", tipo: "Hecho respaldado", g: "faro1", d: "a2", texto: "El piloto del proyecto Faro dura 4 semanas.", guardado: true },
    { id: "m3", tipo: "Hecho respaldado", g: "faro2", d: "b3", texto: "El piloto del proyecto Faro dura 6 semanas.", guardado: true },
    { id: "m4", tipo: "Compromiso dicho", g: "faro1", d: "a8", texto: "Voy a preparar las pruebas de seguridad." },
    { id: "m5", tipo: "Propuesta", g: "faro1", d: "a6", texto: "Podríamos agregar un panel con indicadores de uso.", nota: "Se planteó como posibilidad" },
    { id: "m6", tipo: "Información incierta", g: "faro1", d: "a10", texto: "Creo que el equipo de diseño entrega la maqueta en enero.", nota: "Se dijo con duda" },
    { id: "m7", tipo: "Ejemplo", g: "faro1", d: "a12", texto: "Por ejemplo, yo publicaría los avances cada lunes.", nota: "Se dijo como ejemplo" },
  ],
  diferencia: { motivo: "Las cifras no coinciden", a: "m2", b: "m3" },

  areas: [
    { id: "estudios", nombre: "Estudios", color: "#93c5fd" }, { id: "proyectos", nombre: "Proyectos", color: "#c4b5fd" },
    { id: "hogar", nombre: "Hogar", color: "#ffad9d" }, { id: "mascotas", nombre: "Mascotas", color: "#8be0c3" },
  ],
  tareas: [
    { id: "t1", texto: "Preparar la demostración del proyecto Faro", cuando: "Vie 11 dic", area: "proyectos" },
    { id: "t2", texto: "Comprar alimentos para la semana", cuando: "Sáb 12 dic", area: "hogar" },
    { id: "t3", texto: "Completar el curso de SQL", cuando: "Lun 14 dic", area: "estudios" },
    { id: "t4", texto: "Llevar a Canela a su control", cuando: "Mar 15 dic", area: "mascotas" },
    { id: "t5", texto: "Ordenar los apuntes de estadística", cuando: "Sin fecha", area: "estudios" },
  ],

  mascotas: [
    {
      id: "canela", nombre: "Canela", foto: "fotos/canela.jpg", detalle: ["Perro", "Mestiza", "5 años y 7 meses"],
      paneles: {
        perfil: [["Identidad", "huella", [["Nombre", "Canela"], ["Tipo", "Perro"], ["Raza", "Mestiza"], ["Sexo", "Hembra"]]],
          ["Edad y peso", "fecha", [["Nacimiento", "18 abr 2021"], ["Peso", "12,4 kg"]]],
          ["Observaciones", "nota", [["", "Le gusta dormir al sol."]]]],
        salud: [["Antecedentes de salud", "salud", [], [
          ["Alergia al polen", "2 oct 2025 · Fuente: Clínica Ejemplo", "Confirmado"], ["Cojeó un par de días", "20 ago 2026 · Después de correr", "Observación propia"],
          ["Esterilización", "Sin fecha · Falta confirmarla", "Por verificar"], ["Vacuna anual (ejemplo)", "14 mar 2026 · Carnet de vacunas", "Confirmado"]]]],
        examenes: [["Documentos y exámenes", "informe", [], [["Análisis de sangre", "Examen del 3 nov 2026 · PDF"], ["Radiografía de ejemplo", "Sin fecha · PNG"]]]],
        contactos: [["Emergencias", "alerta", [], [["Persona de Ejemplo", "Contacto principal · 000 000 002"], ["Urgencias Ejemplo", "Todo el día · 000 000 004"]]],
          ["Veterinaria habitual", "huella", [], [["Dra. Ejemplo", "Clínica Ejemplo · 000 000 001"]]]],
      },
    },
    {
      id: "kiwi", nombre: "Kiwi", foto: "fotos/kiwi.jpg", detalle: ["Gato", "2 años (aprox.)"],
      paneles: {
        perfil: [["Identidad", "huella", [["Nombre", "Kiwi"], ["Tipo", "Gato"], ["Raza", ""], ["Sexo", "Macho"]]],
          ["Edad y peso", "fecha", [["Edad aproximada", "2 años"], ["Peso", "4,1 kg"]]]],
        salud: [["Antecedentes de salud", "salud", [], [["Primera vacuna (ejemplo)", "Sin fecha", "Por verificar"]]]],
        examenes: [["Documentos y exámenes", "informe", [], [["Carnet de vacunas", "JPG"]]]],
        contactos: [["Emergencias", "alerta", [], []]],
      },
    },
  ],
  perfil: {
    id: "yo", nombre: "Alex Ejemplo", foto: "fotos/alex.jpg", detalle: ["32 años", "No binario", "Ciudad Inventada"],
    paneles: {
      perfil: [["Datos personales", "persona", [["Nacimiento", "11 feb 1994"], ["Edad", "32 años"], ["Género", "No binario"], ["Ubicación", "Ciudad Inventada"]]],
        ["Sobre mí", "nota", [["", "Persona inventada para probar CopAI. Le gusta leer y caminar por las tardes."]]],
        ["En caso de emergencia", "alerta", [], [["Sam Ejemplo", "Familiar · 000 000 101"]]]],
      salud: [["Salud y bienestar", "salud", [], [["Alergia inventada", "6 may 2024 · Centro Ejemplo", "Confirmado"], ["Medicamento de ejemplo", "Sin fecha", "Por verificar"], ["Duerme mejor sin pantallas", "1 sep 2026", "Observación propia"]]]],
      examenes: [["Mis documentos", "informe", [], [["Certificado de curso", "Estudios · PDF"], ["Credencial de ejemplo", "Identificación · PNG"]]]],
      contactos: [["Emergencia", "alerta", [], [["Sam Ejemplo", "Familiar · 000 000 101"]]], ["Otros contactos", "persona", [], [["Dra. Inventada", "Medicina general · 000 000 102"], ["Vecina de ejemplo", "Tiene copia de las llaves · 000 000 103"]]]],
    },
  },
};
