const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Sharkz@1949",
    database: "newspaper_distribution"
});

connection.connect((err) => {
    if (err) {
        console.error("Database connection failed:");
        console.error(err);
    } else {
        console.log("MySQL Connected Successfully");
    }
});

module.exports = connection;