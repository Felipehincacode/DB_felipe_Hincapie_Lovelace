CREATE database pd_Felipe_Hincapie_lovelace; 

Use pd_Felipe_Hincapie_lovelace;

CREATE TABLE client(
ID_number INT  NOT NULL  UNIQUE PRIMARY KEY,
client_name VARCHAR(150) NOT NULL,
adress VARCHAR (250),
phone VARCHAR (30),
email VARCHAR(100)
);

CREATE TABLE billing(
Id_billing VARCHAR(50)  NOT NULL  UNIQUE PRIMARY KEY,
billin_period CHAR(8) NOT NULL,
amount_billed INT NOT NULL,
ID_number INT  NOT NULL  UNIQUE,
FOREIGN KEY (ID_number) REFERENCES client(ID_number)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);


CREATE TABLE  transactions (
ID_transaction VARCHAR(120) NOT NULL PRIMARY KEY,
date_transaction VARCHAR(100) NOT NULL,
amount_Paid	INT,
transaction_state ENUM('Completada','Pendiente','fallida') NOT NULL,
platform ENUM('Nequi','Daviplata'),
ID_number INT  NOT NULL  UNIQUE,
Id_billing VARCHAR(50)  NOT NULL  UNIQUE,
FOREIGN KEY (ID_number) REFERENCES client (ID_number),
FOREIGN KEY (Id_billing) REFERENCES billing (Id_billing)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);



