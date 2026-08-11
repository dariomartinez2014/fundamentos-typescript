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