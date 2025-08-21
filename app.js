var express = require("express");
var prom = require("prom-client");
const register = prom.register;

var app = express();


const counter = new prom.Counter({
  name: 'aula_request_total',
  help: 'Contador de Request',
});

const gauge = new prom.Gauge({ name: 'aula_free_bytes', help: 'exemplo gauge' });

const summary = new prom.Summary({
  name: 'metric_name',
  help: 'metric_help',
});

const histogram = new prom.Histogram({
  name: 'aula_request_time_seconds',
  help: 'time_seconds_request',
  buckets: [0.1, 5, 15, 50, 100, 500],
});

app.get("/", function (req, res) {
  gauge.set(100 * Math.random());
  counter.inc();
  summary.observe(10);
  histogram.observe(10);
  res.send("Hello World!");
});

app.get("/metrics", async function (req, res) {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
})

app.listen(3000);