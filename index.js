const express = require("express");

const path = require("path");

const app = express();

const port = 3000;

const rootDir = path.join(__dirname, 'views')

app.get("/", (req, res) => {

    res.sendFile(path.join(rootDir, 'index.html'));

});

app.get("/home", (req, res) => {

    const filePath = path.join(rootDir, 'home.html');

    res.sendFile(filePath);

});

app.get("/dashboard", (req, res) => {

    res.sendFile(path.join(rootDir, 'dashboard.html'));

});

app.get("/login", (req, res) => {

    res.sendFile(path.join(rootDir, 'login.html'));

});

app.get("/styles/index.css", (req, res) => {

    res.sendFile(path.join(__dirname, "styles", 'index.css'));

});

app.listen(port, console.log("Server running on port " + port));
