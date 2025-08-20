var express = require("express");
var prom = require("prom-client");
const register = prom.register;

var app = express();


const counter = new prom.Counter({
  name: 'aula_request_total',
  help: 'Contador de Request',
});

app.get("/", function (req, res) {
  counter.inc();
  res.send("Hello World!");
});

app.get("/metrics", async function (req, res) {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
})

app.listen(3000);