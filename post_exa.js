var express = require("express");
var fs = require("fs");
var app = express();
var bodyParser = require("body-parser");
const { Emp } = require("./Emp");
const paths = "C:\\delhiofficefiles\\testfolder\\emp.json";
var urlEncodedParser = bodyParser.urlencoded({ extended: false });
app.use(express.static("./public"));
app.get("/home.html", (req, res) => {
    res.sendFile(__dirname + "/public/" + "home.html");
});
app.post("/p_postemp", urlEncodedParser, (req, res) => {
    var obj = new Emp(req.body.id, req.body.username, req.body.email, req.body.mobile);
    console.log(JSON.stringify(obj));
    wrtFile(JSON.stringify(obj));
    res.end(JSON.stringify(obj));
});
app.listen(8080, () => {
    console.log("Server is up");
});


function wrtFile(c) {
    var ws = fs.createWriteStream(paths);
    ws.write(c);
    ws.end();
    ws.on("close", () => {
        console.log("Done writing");
    });
}

