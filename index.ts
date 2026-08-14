import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";

const rl = readline.createInterface({ input, output });

interface Task {
    id: number;
    title: string;
    completed: boolean;
}

const tareas: Task[] = [];

let nextId: number = 1;


// Agregar tarea
const addTask = (title: string) => {
    const nuevaTarea: Task = {
        id: nextId,
        title: title,
        completed: false
    };

    tareas.push(nuevaTarea);

    nextId++;

    console.log("Tarea agregada.");
};


// Eliminar ultima tarea
const removeTask = () => {
    const eliminada = tareas.pop();

    if (eliminada !== undefined) {
        console.log(`Tarea eliminada: ${eliminada.title}`);
    } else {
        console.log("No hay tareas para eliminar.");
    }
};


// Marcar una tarea como completada usando find()
const markCompleted = (id: number) => {
    const tarea = tareas.find((task) => task.id === id);

    if (tarea !== undefined) {
        tarea.completed = true;

        console.log(`Tarea completada: ${tarea.title}`);
    } else {
        console.log("No se encontro una tarea con ese ID.");
    }
};


// Filtrar tareas pendientes usando filter()
const filterPending = () => {
    return tareas.filter((task) => task.completed === false);
};


// Filtrar tareas completadas usando filter()
const filterCompleted = () => {
    return tareas.filter((task) => task.completed === true);
};


// Listar tareas usando map(), destructuracion y forEach()
const listTasks = (lista: Task[] = tareas) => {
    if (lista.length === 0) {
        console.log("No hay tareas.");
        return;
    }

    const tareasFormateadas = lista.map((task) => {
        const { id, title, completed } = task;

        const estado = completed
            ? "completed"
            : "pending";

        return `[${id}] ${title} - ${estado}`;
    });

    tareasFormateadas.forEach((tarea) => {
        console.log(tarea);
    });
};


async function main() {
    let salir = false;

    while (!salir) {
        console.log("\n--- MENU DE TAREAS ---");
        console.log("1. Agregar tarea");
        console.log("2. Eliminar ultima tarea");
        console.log("3. Listar todas las tareas");
        console.log("4. Marcar tarea como completada");
        console.log("5. Ver tareas pendientes");
        console.log("6. Ver tareas completadas");
        console.log("7. Salir");

        const opcion = await rl.question("Elige una opcion: ");

        if (opcion === "1") {

            const title = await rl.question(
                "Escribe el titulo de la tarea: "
            );

            addTask(title);

        } else if (opcion === "2") {

            removeTask();

        } else if (opcion === "3") {

            console.log("\n--- TODAS LAS TAREAS ---");
            listTasks();

        } else if (opcion === "4") {

            const respuesta = await rl.question(
                "Escribe el ID de la tarea: "
            );

            const id = Number(respuesta);

            markCompleted(id);

        } else if (opcion === "5") {

            console.log("\n--- TAREAS PENDIENTES ---");

            const pendientes = filterPending();

            listTasks(pendientes);

        } else if (opcion === "6") {

            console.log("\n--- TAREAS COMPLETADAS ---");

            const completadas = filterCompleted();

            listTasks(completadas);

        } else if (opcion === "7") {

            salir = true;

            console.log("Programa finalizado.");

        } else {

            console.log("Opcion invalida.");
        }
    }

    rl.close();
}

main();