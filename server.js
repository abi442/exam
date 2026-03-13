const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234",
    database: "LabExamSystem"
});

db.connect(err => {
    if (err) {
        console.log("Database connection failed");
    } else {
        console.log("MySQL Connected");
    }
});

app.post("/student", (req, res) => {

    const { name, reg_no } = req.body;

    const sql = "INSERT INTO students(name,reg_no) VALUES (?,?)";

    db.query(sql, [name, reg_no], (err, result) => {
        if (err) {
            res.send(err);
        } else {
            res.send("Student Added");
        }
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
