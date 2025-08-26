import express from "express";
import employees from "./db/employees.js";

const app = express();

app.route("/").get((req, res) => {
  res.send("Hello Employees!");
});

app.route("/employees").get((req, res) => {
  res.send(employees);
});

app.route("/employees/random").get((req, res) => {
  const { id } = req.params;
  function getRandom(min, max) {
    min = Math.ceil(min); // Round min up to the nearest whole number
    max = Math.floor(max); // Round max down to the nearest whole number
    return Math.floor(Math.random() * (max - min + 1) + min); // The maximum is inclusive and the minimum is inclusive [2]
  }
  const number = getRandom(1, 10);
  console.log = ("Random #:", number);
  const target = employees.find((employee) => employee.id === number);
  res.send(target);
});

app.route("/employees/:id").get((req, res) => {
  const { id } = req.params;
  const target = employees.find((employee) => employee.id === Number(id));
  if (!target) {
    return res.send("That employee doesn't exists!");
  } else {
    res.send(target);
  }
});

export default app;
