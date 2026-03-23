import fs from "fs/promises"; // Permite trabajar con el sistema de archivos de manera asíncrona utilizando promesas

export class FilesUtils {
	static async readFile(pathFile) {
		try {
			const data = await fs.readFile(pathFile, "utf-8"); // Lee el archivo pathfile de manera asíncrona y lo convierte a texto
			return JSON.parse(data); // Convierte el contenido del archivo de texto a un objeto JavaScript utilizando JSON.parse y lo devuelve
		} catch (error) {
			console.error(`Error al leer el archivo`, error);
			throw new Error(`Error al leer el archivo`, error);
		}
	}
}