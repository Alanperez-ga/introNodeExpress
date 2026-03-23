import express from "express";
import dataRouter from "./routers/routes.js"; // Se importa el enrutador definido en el archivo routes.js para manejar las rutas relacionadas con los datos

const app = express(); // Se crea una instancia de la aplicación Express

// Protocolos HTTP

/* 
GET: Se utiliza para solicitar datos del servidor. Por ejemplo, cuando accedes a una página web, estás haciendo una solicitud GET para obtener el contenido de esa página.

POST: Se utiliza para enviar datos al servidor. Por ejemplo, cuando llenas un formulario y lo envías, estás haciendo una solicitud POST para enviar los datos del formulario al servidor.

PUT: Se utiliza para actualizar completamente un recurso existente en el servidor. Por ejemplo, si tienes un perfil de usuario y quieres actualizar toda la información, podrías usar una solicitud PUT.

DELETE: Se utiliza para eliminar un recurso del servidor. Por ejemplo, si quieres eliminar una publicación en una red social, podrías usar una solicitud DELETE.
*/

app.get("/", (req, res) => {
	res.status(200).json({
		message: "¡Hola! Este mensaje llega desde mi servidor Express", // Se envía una respuesta JSON con un mensaje de saludo
	});
});

app.use("/api/v1", dataRouter); // Se utiliza el enrutador para manejar las rutas que comienzan con "/api", lo que significa que cualquier solicitud a "/api/data" será manejada por el DataController definido en el enrutador.

app.listen(3000, () => {
	console.log("Servidor escuchando en el puerto 3000"); // El servidor comienza a escuchar en el puerto 3000 y se muestra un mensaje en la consola
}); // Se puede verificar en un navegador accediendo a http://localhost:3000, aunque no se ha definido ninguna ruta, por lo que no se mostrará contenido específico.
