const prompt = require("prompt-sync")();

let tareas = [];
let idCounter = 1;

function mainMenu() {
  while (true) {
    console.log("\n=== MENU PRINCIPAL ===");
    console.log("1. Ver Mis Tareas");
    console.log("2. Buscar una Tarea");
    console.log("3. Agregar una Tarea");
    console.log("0. Salir");

    const opcion = prompt("Elige una opcion: ");

    if (opcion === "1") verMisTareasMenu();
    else if (opcion === "2") buscarTarea();
    else if (opcion === "3") agregarTarea();
    else if (opcion === "0") break;
    else console.log("Opcion invalida");
  }
}

function verMisTareasMenu() {
  while (true) {
    console.log("\n=== VER MIS TAREAS ===");
    console.log("1. Todas");
    console.log("2. Pendientes");
    console.log("3. En curso");
    console.log("4. Terminadas");
    console.log("0. Volver");

    const opcion = prompt("Elige una opcion: ");
    if (opcion === "0") break;

    let filtro;
    if (opcion === "1") filtro = "todas";
    else if (opcion === "2") filtro = "pendiente";
    else if (opcion === "3") filtro = "en curso";
    else if (opcion === "4") filtro = "terminada";
    else {
      console.log("Opcion invalida");
      continue;
    }

    listarTareas(filtro);
  }
}

function listarTareas(filtro) {
  let lista = tareas;
  if (filtro !== "todas") {
    lista = tareas.filter(t => t.estado === filtro);
  }

  if (lista.length === 0) {
    console.log("No hay tareas para mostrar");
    return;
  }

  console.log("\n=== LISTADO DE TAREAS ===");
  lista.forEach(t => {
    console.log(`${t.id}. ${t.titulo} [${t.estado}]`);
  });

  console.log("0. Volver");
  const id = prompt("Elige una tarea por ID: ");
  if (id !== "0") {
    const tarea = tareas.find(t => t.id == id);
    if (tarea) mostrarDetalles(tarea);
    else console.log("ID invalido");
  }
}

function mostrarDetalles(tarea) {
  console.log("\n=== DETALLES DE TAREA ===");
  console.log("Titulo:", tarea.titulo || "Sin datos");
  console.log("Descripcion:", tarea.descripcion || "Sin datos");
  console.log("Estado:", tarea.estado);
  console.log("Dificultad:", tarea.dificultad);
  console.log("Vencimiento:", tarea.vencimiento || "Sin datos");
  console.log("Creacion:", tarea.creacion);

  console.log("\nE. Editar");
  console.log("0. Volver");
  const opcion = prompt("Elige una opcion: ");
  if (opcion.toLowerCase() === "e") editarTarea(tarea);
}

function editarTarea(tarea) {
  console.log("\n=== EDITAR TAREA ===");
  tarea.titulo = prompt("Nuevo titulo: ") || tarea.titulo;
  tarea.descripcion = prompt("Nueva descripcion: ") || tarea.descripcion;

  console.log("1. Pendiente  2. En curso  3. Terminada");
  const est = prompt("Nuevo estado: ");
  if (est === "1") tarea.estado = "pendiente";
  else if (est === "2") tarea.estado = "en curso";
  else if (est === "3") tarea.estado = "terminada";

  console.log("1. Baja  2. Media  3. Alta");
  const dif = prompt("Nueva dificultad: ");
  if (dif === "1") tarea.dificultad = "baja";
  else if (dif === "2") tarea.dificultad = "media";
  else if (dif === "3") tarea.dificultad = "alta";

  const venc = prompt("Nueva fecha de vencimiento: ");
  if (venc) tarea.vencimiento = venc;

  console.log("Tarea actualizada");
}

function agregarTarea() {
  console.log("\n=== AGREGAR TAREA ===");
  const titulo = prompt("Titulo: ");
  const descripcion = prompt("Descripcion: ");

  console.log("1. Pendiente  2. En curso  3. Terminada");
  const est = prompt("Estado: ");
  let estado = "pendiente";
  if (est === "2") estado = "en curso";
  else if (est === "3") estado = "terminada";

  console.log("1. Baja  2. Media  3. Alta");
  const dif = prompt("Dificultad: ");
  let dificultad = "baja";
  if (dif === "2") dificultad = "media";
  else if (dif === "3") dificultad = "alta";

  const vencimiento = prompt("Fecha de vencimiento (opcional): ");

  const tarea = {
    id: idCounter++,
    titulo,
    descripcion,
    estado,
    dificultad,
    vencimiento: vencimiento || null,
    creacion: new Date().toLocaleString()
  };

  tareas.push(tarea);
  console.log("Tarea agregada correctamente");
}

function buscarTarea() {
  console.log("\n=== BUSCAR TAREA ===");
  const clave = prompt("Ingrese palabra clave: ");
  const resultados = tareas.filter(t =>
    t.titulo.includes(clave) || t.descripcion.includes(clave)
  );

  if (resultados.length === 0) {
    console.log("No se encontraron tareas");
    return;
  }

  resultados.forEach(t => console.log(`${t.id}. ${t.titulo} [${t.estado}]`));
  const id = prompt("Elige una tarea por ID: ");
  const tarea = tareas.find(t => t.id == id);
  if (tarea) mostrarDetalles(tarea);
}

mainMenu();
