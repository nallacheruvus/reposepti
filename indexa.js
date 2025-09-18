var express = require("express");
var app = express();
var header = "<br/><hr/><br/><h1>Welcome to expressjs site</h1><br/><hr/><br/>";
var menu = header+"<br/><hr/><br/><center><table><tr><td><a href=\"/home\">Home</a></td><td><a href=\"/about\">About</a></td><td><a href=\"/contact\">Contact</a></td><td><a href=\"/proj\">Projects</a></td></tr></table></center><br/><hr/><br/>";
var footer = "<br/><hr/><br/><center>&copy;Satish Pubs LLC....Varnasi,India....</center><br/><hr/><br/>";
app.get("/home", (req, res) => {
    res.send(menu + "<br/><hr/><br/><h1>Welcome to Satish Publishers</h1><br/><hr/><br/>" + footer);
});

app.get("/about", (req, res) => {
    let str = "<p>We specialize in religious literature and all people from all walks of life can enjoy shopping with us. We have developed a speciasl portal for you to browse through our catalog. <cite>www.satishpubs.com</cite></p>";
    res.send(menu + str + footer);
});

app.get("/contact", (req, res) => {
    var str = "<br/><hr/><br/><address>Satish Pubs LLC,<br/>Near Dashwamedha ghat,<br/>Benaras, India</address><br/><hr/><br/>";
    res.send(menu + str + footer);
});

app.get("/proj", (req, res) => {
    res.send(menu+"<br/><hr/><br/><h1>We have our presence world wide for any kind of books on religion approach us for best results....</h1>"+footer)
});

app.listen(3000, () => {
    console.log("Server is up!");
});