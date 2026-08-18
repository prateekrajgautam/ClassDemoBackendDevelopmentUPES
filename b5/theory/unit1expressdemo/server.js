const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Backend Server Running testing with nodemon");
});

app.listen(3000, () => {
    console.log("B5 Server started at http://localhost:3000");
});
