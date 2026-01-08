const compression = require("compression");
const { default: helmet } = require("helmet");
const express = require("express");
const morgan = require("morgan");
const app = express();

//init middlewares
app.use(morgan("dev"));
app.use(helmet());
app.use(compression());

//init db
app.get("/", (req, res, next) => {
  return res.status(200).json({ message: "Hello World!" });
});

//init routes

module.exports = app;
