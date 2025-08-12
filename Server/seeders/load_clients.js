/*se encarga de cargar los libros a la base de datos*/
import fs from 'fs'; // es la que me permite leer archivos
import path from 'path'; // esta muestra la ruta actual
import csv from 'csv-parser';
import { pool } from "../../db_conection_pool.js"


export async function loadClients() {

    const rutaArchivo = path.resolve('../Data/client.csv');
    const client = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (fila) => {
                client.push([
                    fila.ID_number,
                    fila.client_name,
                    fila.adress,
                    fila.phone,
                    fila.email
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO client (ID_number,client_name,adress,phone,email) VALUES ?';
                    const [result] = await pool.query(sql, [client]);

                    console.log(`✅ Se insertaron ${result.affectedRows} client.`);
                    resolve(); // Termina exitosamente
                } catch (error) {
                    console.error('❌ Error al insertar client:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error al leer el archivo CSV de client:', err.message);
                reject(err);
            });
    });
}
