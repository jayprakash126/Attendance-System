// backend/server.js
import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "1234", // change if needed
  multipleStatements: true
};

let db;

async function initDB() {
  try {
    db = await mysql.createConnection(dbConfig);
    await db.query("CREATE DATABASE IF NOT EXISTS attendance_db");
    await db.query("USE attendance_db");

    // 🔴 Always drop and recreate table (so dummy data is inserted)
    await db.query("DROP TABLE IF EXISTS students");

    await db.query(`
      CREATE TABLE students (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        roll_number VARCHAR(50) NOT NULL,
        class_name VARCHAR(50) NOT NULL,
        father_name VARCHAR(100) NOT NULL,
        status VARCHAR(20) DEFAULT 'Absent'
      );
    `);

    // ✅ Insert 5 fixed rows
    await db.query(`
      INSERT INTO students (name, roll_number, class_name, father_name) VALUES
      ('Aashish Sharma','101','10A','Raj Sharma'),
      ('Arun Kumar','102','10A','Suresh Kumar'),
      ('Abhash Singh','103','10B','Ramesh Singh'),
      ('Arjun Prajapati ','104','9A','Mahesh Prajapati'),
      ('Nityam Saini','105','9B','Satish Saini'),
      ('Mahak','106','9B','Rajesh');
    `);

    console.log("✅ Database & students table created with 5 dummy rows");
  } catch (err) {
    console.error("DB Error:", err);
  }
}

// Fetch all students
app.get("/students", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM students");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

// Add a new student
app.post("/students", async (req, res) => {
  const { name, roll_number, class_name, father_name } = req.body;
  try {
    const [result] = await db.query(
      "INSERT INTO students (name, roll_number, class_name, father_name) VALUES (?, ?, ?, ?)",
      [name, roll_number, class_name, father_name]
    );
    res.json({ id: result.insertId, name, roll_number, class_name, father_name });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database insert failed" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
  await initDB();
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
