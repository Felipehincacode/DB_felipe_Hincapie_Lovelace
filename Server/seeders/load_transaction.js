/*se encarga de cargar los libros a la base de datos*/
import fs from 'fs'; // es la que me permite leer archivos
import path from 'path'; // esta muestra la ruta actual
import csv from 'csv-parser';
import { pool } from "../../db_conection_pool.js"


export async function loadTransaction() {

    const rutaArchivo = path.resolve('../Data/transaction.csv');
    const transaction = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (fila) => {
                transaction.push([
                    fila.ID_transaction,
                    fila.date_transaction,
                    fila.amount_Paid,
                    fila.transaction_state,
                    fila.platform,
                    fila.ID_number,
                    fila.Id_billing

                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO transactions (ID_transaction,date_transaction,amount_Paid,transaction_state,platform,ID_number,Id_billing) VALUES ?';
                    const [result] = await pool.query(sql, [transaction]);

                    console.log(`✅ Se insertaron ${result.affectedRows} transaction.`);
                    resolve(); // Termina exitosamente
                } catch (error) {
                    console.error('❌ Error al insertar transaction:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error al leer el archivo CSV de transaction:', err.message);
                reject(err);
            });
    });
}
