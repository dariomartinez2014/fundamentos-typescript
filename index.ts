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

const listTasks = () => {
    if (tareas.length === 0) {
        console.log("No hay tareas.");
    } else {
        for (let i = 0; i < tareas.length; i++) {
            const tarea = tareas[i];

            if (tarea !== undefined) {
                const estado = tarea.completed
                    ? "completed"
                    : "pending";

                console.log(
                    `[${tarea.id}] ${tarea.title} - ${estado}`
                );
            }
        }
    }
};

const removeTask = () => {
    const eliminada = tareas.pop();

    if (eliminada !== undefined) {
        console.log(`Tarea eliminada: ${eliminada.title}`);
    } else {
        console.log("No hay tareas para eliminar.");
    }
};

async function main() {
    let salir = false;

    while (!salir) {
        console.log("\n--- MENU DE TAREAS ---");
        console.log("1. Agregar tarea");
        console.log("2. Eliminar ultima tarea");
        console.log("3. Listar tareas");
        console.log("4. Salir");

        const opcion = await rl.question("Elige una opcion: ");

        if (opcion === "1") {
            const title = await rl.question(
                "Escribe el titulo de la tarea: "
            );

            addTask(title);

        } else if (opcion === "2") {
            removeTask();

        } else if (opcion === "3") {
            listTasks();

        } else if (opcion === "4") {
            salir = true;
            console.log("Programa finalizado.");

        } else {
            console.log("Opcion invalida.");
        }
    }

    rl.close();
}

main();