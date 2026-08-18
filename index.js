const express = require("express");

const path = require("path");

const app = express();

const port = 3000;

const rootDir = path.join(__dirname, 'views')

app.get("/", (req, res) => {

    res.sendFile(path.join(rootDir, 'index.html'));

});

app.get("/profilePhoto", (req, res) => {

    res.sendFile(path.join(__dirname, 'images/profilePhoto.jpg'));

});

app.get("/styles/index.css", (req, res) => {

    res.sendFile(path.join(__dirname, "styles", 'index.css'));

});

app.listen(port, console.log("Server running on port " + port));
