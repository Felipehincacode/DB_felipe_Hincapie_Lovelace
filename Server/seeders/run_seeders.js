import { loadClients } from "./load_clients.js";
import { loadbilling } from "./load_billing.js";
import { loadTransaction } from "./load_transaction.js";


(async () => {
    try {
        console.log('🚀 Iniciando seeders...');
        
        await loadClients();
        await loadbilling();
        await loadTransaction();

        console.log('✅ Todos los seeders ejecutados correctamente.');
    } catch (error) {
        console.error('❌ Error ejecutando los seeders:', error.message);
    } finally {
        process.exit();
    }
})()