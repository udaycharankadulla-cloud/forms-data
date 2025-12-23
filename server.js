const express = require("express");
const bcrypt = require("bcrypt");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ Database connection
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "your_db_password",
  database: "your_db_name"
});

// ✅ HOME ROUTE (FIX FOR Cannot GET /)
app.get("/", (req, res) => {
  res.send("Server is running successfully 🚀");
});

// ✅ REGISTER ROUTE
app.post("/register", async (req, res) => {
  const { fullName, email, mobile, password } = req.body;

  if (!fullName || !email || !mobile || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `
      INSERT INTO users (full_name, email, mobile, password_hash)
      VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [fullName, email, mobile, hashedPassword], (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res
            .status(409)
            .json({ message: "Email or Mobile already registered" });
        }
        return res.status(500).json({ message: "Database error" });
      }

      res.status(201).json({ message: "User registered successfully" });
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ START SERVER
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
