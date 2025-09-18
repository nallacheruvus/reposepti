var express = require("express");
var app = express();
var bodyParser = require("body-parser");
var urlEncodedParser = bodyParser.urlencoded({ extended: false });
app.use(express.static("./public"));
app.get("/index.html", (req, res) => {
    res.sendFile(__dirname + "/public/" + "index.html");
});
app.post("/p_post", urlEncodedParser, (req, res) => {
    var loginObj = { username: req.body.username, password: req.body.password };
    console.log(JSON.stringify(loginObj));
    res.end(JSON.stringify(loginObj));
});
app.listen(8080, () => {
    console.log("Server is up");
});


