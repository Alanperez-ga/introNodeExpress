import { FilesUtils } from "../utils/file.util.js"; // Importa la clase FilesUtils desde el archivo file.util.js ubicado en la carpeta utils

export class DataService {
    static async readData() {
        try {
            const PATH = "./src/data/data.json"; // Define la ruta del archivo data.json que contiene la data del usuario
            console.log(`[INFO] Leyendo la data del usuario ubicado en ${PATH}`); // Imprime un mensaje en la consola indicando que se está leyendo la data del usuario
            
            const data = await FilesUtils.readFile(PATH); // Lee el archivo data.json utilizando la función readFile de la clase FilesUtils
            console.log(`[DEBUG] Data recopilada: ${data}`); // Imprime un mensaje en la consola indicando que la data del usuario se ha leído correctamente
            
            return data; // Convierte el contenido del archivo de texto a un objeto JavaScript utilizando JSON.parse y lo devuelve
        }
        catch (error) {
            console.error(`[ERROR] no se pudo leer la data del usuario`, error);
            throw new Error(`Error al leer el archivo`, error);
        }
    }
}