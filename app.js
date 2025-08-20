var express = require("express");
var prom = require("prom-client");
const register = prom.register;

var app = express();


const counter = new prom.Counter({
  name: 'aula_request_total',
  help: 'Contador de Request',
});

const gauge = new prom.Gauge({ name: 'aula_free_bytes', help: 'exemplo gauge' });

app.get("/", function (req, res) {
  gauge.set(100 * Math.random());
  counter.inc();
  res.send("Hello World!");
});

app.get("/metrics", async function (req, res) {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
})

app.listen(3000);