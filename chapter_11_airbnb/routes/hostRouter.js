const path = require("path");

const express = require("express");
const hostRouter = express.Router();

// Local Module
const rootDir = require('../utils/path_util');

hostRouter.get("/add-home", (req, res, next) => {
  res.sendFile(path.join(rootDir, "views", "add_home.html"));
});

hostRouter.post("/add-home", (req, res, next) => {
  console.log(req.body);
  res.sendFile(path.join(rootDir, "views", "home_added.html"));
  //   res.send(`<h1>Home Register Successfully</h1>
  //      <a href="/">Go to Home</a>
  //     `);
});

module.exports = hostRouter;
