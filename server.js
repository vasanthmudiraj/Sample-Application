const express = require("express");
const { join } = require("path");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const app = express();

app.use(express.static(join(__dirname)));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Root@1234",
  database: "demodb"
});

db.connect((err) => {
  if (err) throw err;
  console.log("Connected to MySQL Database");
});

app.post("/register", (req, res) => {
  const { email, password } = req.body;
  const checkUserQuery = "SELECT * FROM users WHERE email = ?";
  db.query(checkUserQuery, [email], (err, result) => {
    if (err) {
      console.error("Error checking user:", err);
      return res.status(500).json({ success: false, message: "Server error" });
    }
    if (result.length > 0) {
      return res.json({ success: false, message: "User already registered" });
    } else {
      const insertQuery = "INSERT INTO users (email, password) VALUES (?, ?)";
      db.query(insertQuery, [email, password], (err, result) => {
        if (err) {
          console.error("Error registering user:", err);
          return res.status(500).json({ success: false, message: "Server error" });
        }
        res.json({ success: true, message: "Registration successful" });
      });
    }
  });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const query = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(query, [email, password], (err, result) => {
    if (err) {
      console.error("Error querying database:", err);
      return res.status(500).json({ success: false, message: "Server error" });
    }
    if (result.length > 0) {
      res.json({ success: true, email });
    } else {
      res.json({ success: false, message: "Invalid credentials" });
    }
  });
});

app.get("/", (_, res) => {
  res.sendFile(join(__dirname, "index.html"));
});

app.listen(8080, () => console.log("Application running on http://localhost:8080"));