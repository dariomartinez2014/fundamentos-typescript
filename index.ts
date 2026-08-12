import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';

const rl = readline.createInterface({ input, output });
// 🚫 No eliminar las líneas de arriba ⬆️


// ✍️ Escribe tu código aquí 👇

const systemName: string = "Sistema de Dario";
const version: number = 1;
const userName: string = "Dario";

const nextVersion: number = version + 1;

console.log("==============================");
console.log("     " + systemName + " v" + version);
console.log("     ¡Bienvenido, " + userName + "!");
console.log("     Próxima versión: " + version + " + 1 = " + nextVersion);
console.log("==============================");


// 🚫 No eliminar las líneas de abajo ⬇️
rl.close();

import * as readline from "readline/promises";
import { stdin as input, stdout as output } from "process";

const rl = readline.createInterface({ input, output });

async function main() {

    const tareas: string[] = [];

    let salir = false;

    while (!salir) {

        console.log("\n--- MENÚ DE TAREAS ---");
        console.log("1. Agregar tarea");
        console.log("2. Eliminar última tarea");
        console.log("3. Listar tareas");
        console.log("4. Salir");

        const opcion = await rl.question("Elige una opción: ");

        if (opcion === "1") {

            const titulo = await rl.question("Escribe el título de la tarea: ");

            tareas.push(titulo);

            console.log("Tarea agregada.");

        } else if (opcion === "2") {

            const eliminada = tareas.pop();

            if (eliminada !== undefined) {
                console.log("Tarea eliminada:", eliminada);
            } else {
                console.log("No hay tareas para eliminar.");
            }

        } else if (opcion === "3") {

            if (tareas.length === 0) {

                console.log("No hay tareas.");

            } else {

                console.log("\nLista de tareas:");

                for (let i = 0; i < tareas.length; i++) {
                    console.log((i + 1) + ". " + tareas[i]);
                }
            }

        } else if (opcion === "4") {

            salir = true;
            console.log("Programa finalizado.");

        } else {

            console.log("Opción inválida.");
        }
    }

    rl.close();
}

main();