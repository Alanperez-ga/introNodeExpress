import { DataService } from "../services/data.service.js"; // Se importa el servicio de datos que se encargará de leer el archivo JSON

export class DataController {
    static async getAllData(req, res) {
        try {
            const data = await DataService.readData();
            res.status(200).json({
                message: 'Archivo leído correctamente',
                statusCode: 200,
                data
            })
        } catch (error) {
            res.status(500).json({
                message: 'Error al leer el archivo',
                statusCode: 500,
                error
            })
        }
    }
}