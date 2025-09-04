    const express = require("express");
    const mysql = require("mysql2");
    const cors = require("cors");

    const app = express();
    const port = 8800;

    app.use(cors());
    app.use(express.json()); // ⭐⭐ Important for req.body ⭐⭐

    // Create MySQL connection
    const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "mummy@12345count",
    database: "test",
    });

    // Optional: Test connection immediately
    connection.connect((err) => {
    if (err) {
        console.error("Error connecting to MySQL:", err);
        process.exit(1);
    }
    console.log("Connected to MySQL database!");
    });

    // GET: Root
    app.get("/", (req, res) => {
    res.send("hello this is the backend");
    });

    // GET: All books
    app.get("/books", (req, res) => {
    const q = "SELECT * FROM books";
    connection.query(q, (err, result) => {
        if (err) return res.send(err);
        return res.json(result);
    });
    });

    // POST: Create book
    app.post("/books", (req, res) => {
    const q = "INSERT INTO books (`title`, `desc`, `price`, `cover`) VALUES (?)";
    const values = [
        req.body.title,
        req.body.desc,
        req.body.price,
        req.body.cover,
    ];
    connection.query(q, [values], (err, result) => {
        if (err) return res.send(err);
        return res.json(result);
    });
    });

    // DELETE: Delete book by ID
    app.delete("/books/:id", (req, res) => {
    const bookId = req.params.id;
    const q = "DELETE FROM books WHERE id = ?";
    connection.query(q, [bookId], (err, data) => {
        if (err) return res.send(err);
        return res.json(data);
    });
    });

    // PUT: Update book by ID
    app.put("/books/:id", (req, res) => {
    const bookId = req.params.id;
    const q =
        "UPDATE books SET `title` = ?, `desc` = ?, `price` = ?, `cover` = ? WHERE id = ?";
    const values = [
        req.body.title,
        req.body.desc,
        req.body.price,
        req.body.cover,
    ];
    connection.query(q, [...values, bookId], (err, data) => {
        if (err) return res.send(err);
        return res.json(data);
    });
    });

    // Start server
    app.listen(port, () => {
    console.log(`App is listening on port ${port} on backend!!`);
    });
 