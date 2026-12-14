const express = require("express");

const path = require("path");

const routeDirectory = require("../utils/path_util");

const homeRoute = express.Router();

homeRoute.get("/", (req, res, next) => {
  res.sendFile(path.join(routeDirectory, "views", "home.html"));
});

module.exports = homeRoute;
