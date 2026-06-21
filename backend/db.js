const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "akshitha@2006",
    database: "inventory_db"
});

connection.connect((err) => {
    if(err){
        console.log("Database Connection Failed");
        console.log(err);
    }
    else{
        console.log("MySQL Connected");
    }
});

module.exports = connection;