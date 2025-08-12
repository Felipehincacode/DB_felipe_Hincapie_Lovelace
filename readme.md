# ExpertSoft visualizing System

This is a monolotic system for visualizing data from bank transactions. its the solution for riwi final test. The backend is built with Node.js and Express, the database is managed with MySQL, and the frontend is located within the app folder.

---

## Technologies used

Node.js
Express.js
MySQL
HTML, CSS, JavaScript (Frontend)
csv-parser (to load data from CSV files)
vite

---

## Project Structure

```bash
biblioteca/
│
├── docs/ # Documentation
            #MER.pdf diagrams a tables built on draw.io
│       ...
├── app/ # Frontend ( CSS, JS)
│       ...
├── server/ # Backend node.js y express.js
│       ...
├── index.html 
├── 
├── .gitignore
└── README.md
```

## Installation


1. Clone the repository:

```bash
git clone 
```
2. Install dependencies:

```bash
npm install
```



3. Initialize the backend (make sure you are on db_felipe_hincapie_lovelace directory)::
```bash
 node ./Server/index.js
```

4. initialice the front with live-server


Explicación de la normalización.


How i normalice the excel  table?

first i think theres are duplicate data? i found it so i compress the tabla deleting duplicated data. Then i thoug how many  tables can i trim the bigtable, the answer was 3 clients, billing and transacctions, i made a copy on a new page, the i thoug how each table is parent with the others so i begin to draw in draw.io



- masive load of data form a csv file ¿how can you do it?
First  you should verify that the db its working ¿how? just run this command

```bash
 node ./Server/db_conection_pool.js
```

then You just have to run the file run seeders, located on  the seeders directory

```bash
 node ./Server/seeders/run_seeders.js
```


Mi name is Felipe Hincapié Murillo, im from Lovelace clan and my email is   fotopipets@gmail.com

# License
This project is under the MIT license. You are free to use, modify, and distribute it.
