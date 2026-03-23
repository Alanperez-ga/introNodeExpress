import { Router } from "express";
import { DataController } from "../controllers/data.controller.js";

const router = Router(); // Se crea una instancia del enrutador de Express

router.get('/data', DataController.getAllData); // Se define una ruta GET en el enrutador para la ruta "/data" que llama al método getAllData del DataController

export default router; // Se exporta el enrutador para que pueda ser utilizado en otras partes de la aplicación, como en el archivo main.js donde se integrará con la aplicación Express.