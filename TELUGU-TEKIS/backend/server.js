const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Load user data
const users = JSON.parse(fs.readFileSync("backend/users.json", "utf-8"));

// Login API
app.post("/login", (req, res) => {
    const { username, password } = req.body;
    
    if (users[username] && users[username] === password) {
        res.json({ success: true, message: "Login successful!" });
    } else {
        res.status(401).json({ success: false, message: "Invalid username or password" });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
