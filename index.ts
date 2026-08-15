 const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// INTERFAZ

interface Tarea {
  id: number;
  title: string;
  completed: boolean;
}

// ARREGLO DE TAREAS

let tareas: Tarea[] = [];

let siguienteId: number = 1;

// FUNCIÓN PARA HACER PREGUNTAS

function preguntar(pregunta: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(pregunta, (respuesta: string) => {
      resolve(respuesta);
    });
  });
}

// SIMULAR GUARDADO EN BASE DE DATOS

function saveToDB(tarea: Tarea): Promise<void> {
  return new Promise((resolve) => {
    console.log("Guardando tarea en la base de datos...");

    setTimeout(() => {
      console.log("Tarea guardada en la base de datos:");
      console.log(tarea);

      resolve();
    }, 2000);
  });
}

// AGREGAR TAREA

async function addTask(title: string): Promise<void> {
  try {
    if (title.trim() === "") {
      throw new Error("El título de la tarea no puede estar vacío");
    }

    const nuevaTarea: Tarea = {
      id: siguienteId,
      title: title,
      completed: false,
    };

    await saveToDB(nuevaTarea);

    tareas.push(nuevaTarea);

    siguienteId++;

    console.log("Tarea agregada correctamente");
  } catch (error) {
    if (error instanceof Error) {
      console.log("Error:", error.message);
    }
  }
}

// LISTAR TODAS LAS TAREAS

function listarTareas(): void {
  if (tareas.length === 0) {
    console.log("No hay tareas registradas");
  } else {
    console.log("\n--- LISTA DE TAREAS ---");

    tareas.forEach((tarea) => {
      console.log(
        "ID:",
        tarea.id,
        "| Tarea:",
        tarea.title,
        "| Completada:",
        tarea.completed
      );
    });
  }
}

// MARCAR TAREA COMO COMPLETADA

function completarTarea(id: number): void {
  const tareaEncontrada = tareas.find((tarea) => tarea.id === id);

  if (tareaEncontrada) {
    tareaEncontrada.completed = true;

    console.log("Tarea marcada como completada");
  } else {
    console.log("No se encontró una tarea con ese ID");
  }
}

// VER TAREAS PENDIENTES

function verTareasPendientes(): void {
  const pendientes = tareas.filter((tarea) => tarea.completed === false);

  if (pendientes.length === 0) {
    console.log("No hay tareas pendientes");
  } else {
    console.log("\n--- TAREAS PENDIENTES ---");

    pendientes.forEach((tarea) => {
      console.log(
        "ID:",
        tarea.id,
        "| Tarea:",
        tarea.title
      );
    });
  }
}

// VER TAREAS COMPLETADAS

function verTareasCompletadas(): void {
  const completadas = tareas.filter((tarea) => tarea.completed === true);

  if (completadas.length === 0) {
    console.log("No hay tareas completadas");
  } else {
    console.log("\n--- TAREAS COMPLETADAS ---");

    completadas.forEach((tarea) => {
      console.log(
        "ID:",
        tarea.id,
        "| Tarea:",
        tarea.title
      );
    });
  }
}

// ELIMINAR TAREA POR ID
// RETO EXTRA DEL VIERNES

function eliminarTarea(id: number): void {
  const indice = tareas.findIndex((tarea) => tarea.id === id);

  if (indice !== -1) {
    tareas.splice(indice, 1);

    console.log("Tarea eliminada correctamente");
  } else {
    console.log("No se encontró una tarea con ese ID");
  }
}

// MENÚ PRINCIPAL

async function menu(): Promise<void> {
  let salir: boolean = false;

  while (salir === false) {
    console.log("\n--- MENU DE TAREAS ---");
    console.log("1. Agregar tarea");
    console.log("2. Eliminar tarea por ID");
    console.log("3. Listar todas las tareas");
    console.log("4. Marcar tarea como completada");
    console.log("5. Ver tareas pendientes");
    console.log("6. Ver tareas completadas");
    console.log("7. Salir");

    const opcion = await preguntar("Elige una opcion: ");

    if (opcion === "1") {
      const titulo = await preguntar(
        "Escribe el título de la tarea: "
      );

      await addTask(titulo);
    }

    else if (opcion === "2") {
      listarTareas();

      const idTexto = await preguntar(
        "Escribe el ID de la tarea que deseas eliminar: "
      );

      const id = Number(idTexto);

      eliminarTarea(id);
    }

    else if (opcion === "3") {
      listarTareas();
    }

    else if (opcion === "4") {
      listarTareas();

      const idTexto = await preguntar(
        "Escribe el ID de la tarea que deseas completar: "
      );

      const id = Number(idTexto);

      completarTarea(id);
    }

    else if (opcion === "5") {
      verTareasPendientes();
    }

    else if (opcion === "6") {
      verTareasCompletadas();
    }

    else if (opcion === "7") {
      console.log("Programa finalizado");

      salir = true;
    }

    else {
      console.log("Opción no válida");
    }
  }

  rl.close();
}

// INICIAR PROGRAMA

menu();