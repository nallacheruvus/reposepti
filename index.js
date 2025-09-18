var express = require("express");
var app = express();

app.get("/first", function (req, res) {
    res.send("Welcome to express js");
});

app.post("/sec", (req, res) => {
    res.send("Post request fired");
});

app.put("/third", (req, res) => {
    res.send("Put request fired");
});

app.delete("/four", (req, res) => {
    res.send("Delete fired");
});

app.get("/page", (req, res) => {
    res.send("<br/><hr/><br/><h1>Welcome to expressjs all!</h1>")
});

app.listen(3000, () => { 
    console.log("Server is up and running");
});