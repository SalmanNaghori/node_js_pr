const path = require("path");

const express = require("express");
const hostRouter = express.Router();

// Local Module
const rootDir = require("../utils/path_util");

hostRouter.get("/add-home", (req, res, next) => {
  res.sendFile(path.join(rootDir, "views", "add_home.html"));
});

const registeredHome = [];

hostRouter.post("/add-home", (req, res, next) => {
  console.log(req.body);
  registeredHome.push({ houseName: req.body.houseName });
  res.sendFile(path.join(rootDir, "views", "home_added.html"));
});

exports.hostRouter = hostRouter;
exports.registeredHome = registeredHome;
