const API_URL = "http://localhost:3000/transactions";
const API_URL1 = "http://localhost:3000/clients";
const API_URL2 = "http://localhost:3000/billing";

const tablatransactions = document.getElementById("tablatransactions");
const transactionForm = document.getElementById("transactionForm");

// load transactions
async function cargartransactions() {
    const res = await fetch(API_URL);
    const data = await res.json();

    tablatransactions.innerHTML = "";
    data.forEach(p => {
        tablatransactions.innerHTML += `
            <tr>
                <td>${p.ID_transaction}</td>
                <td>${p.date_transaction}</td>
                <td>${p.amount_Paid}</td>
                <td>${p.transaction_state}</td>
                <td>${p.platform}</td>
                <td>${p.ID_number}</td>
               
            </tr>
        `;
    });

}

const tablaclients = document.getElementById("tablaclients");


// load clients
async function cargarclients() {
    const res = await fetch(API_URL1);
    const data = await res.json();

    tablaclients.innerHTML = "";
    data.forEach(p => {
        tablaclients.innerHTML += `
            <tr>
                <td>${p.ID_number}</td>
                <td>${p.client_name}</td>
                <td>${p.adress}</td>
                <td>${p.phone}</td>
                <td>${p.email}</td>             
               
            </tr>
        `;
    });

}

const tablabilling = document.getElementById("tablabilling");
// load billings
async function cargarbilling() {
    const res = await fetch(API_URL2);
    const data = await res.json();

    tablabilling.innerHTML = "";
    data.forEach(p => {
        tablabilling.innerHTML += `
            <tr>
                <td>${p.Id_billing}</td>
                <td>${p.billin_period}</td>
                <td>${p.amount_billed}</td>
                <td>${p.ID_number}</td>
                       
               
            </tr>
        `;
    });

}


// Inicializar
cargartransactions();
cargarclients();
cargarbilling();