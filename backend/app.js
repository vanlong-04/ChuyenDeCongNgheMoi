const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Kết nối MySQL
const db = mysql.createConnection({
    host: process.env.DB_HOST || "db",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "123456",
    database: process.env.DB_NAME || "devopsdb"
});

db.connect((err) => {
    if (err) {
        console.log("Database error:", err);
    } else {
        console.log("Connected to MySQL");
    }
});

// Health check
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

// Trang thông tin sinh viên
app.get("/about", (req, res) => {
    res.json({
        name: "Chung Van Long",
        studentId: "2251220127",
        class: "YourClass"
    });
});

// Lấy danh sách sinh viên
app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

// Thêm sinh viên
app.post("/students", (req, res) => {
    const { name, email, phone, className } = req.body;

    db.query(
        "INSERT INTO students (name,email,phone,class) VALUES (?,?,?,?)",
        [name, email, phone, className],
        (err, result) => {
            if (err) {
                res.status(500).json(err);
            } else {
                res.json({ message: "Student added" });
            }
        }
    );
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server running on port 3000");
});