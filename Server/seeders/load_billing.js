/*se encarga de cargar los libros a la base de datos*/
import fs from 'fs'; // es la que me permite leer archivos
import path from 'path'; // esta muestra la ruta actual
import csv from 'csv-parser';
import { pool } from "../../db_conection_pool.js"


export async function loadbilling() {

    const rutaArchivo = path.resolve('../Data/billing.csv');
    const billing = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (fila) => {
                billing.push([
                    fila.Id_billing,
                    fila.billin_period,
                    fila.amount_billed,
                    fila.ID_number                   
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO billing (Id_billing,billin_period,amount_billed,ID_number) VALUES ?';
                    const [result] = await pool.query(sql, [billing]);

                    console.log(`✅ Se insertaron ${result.affectedRows} billing.`);
                    resolve(); // Termina exitosamente
                } catch (error) {
                    console.error('❌ Error al insertar billing:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error al leer el archivo CSV de billing:', err.message);
                reject(err);
            });
    });
}
