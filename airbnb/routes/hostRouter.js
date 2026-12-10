const path = require("path");

const express = require("express");
const hostRouter = express.Router();

hostRouter.get("/add-home", (req, res, next) => {
  res.sendFile(path.join(__dirname, "..", "views", "add_home.html"));
});

hostRouter.post("/add-home", (req, res, next) => {
  console.log(req.body);
  res.sendFile(path.join(__dirname, "..", "views", "home_added.html"));
  //   res.send(`<h1>Home Register Successfully</h1>
  //      <a href="/">Go to Home</a>
  //     `);
});

module.exports = hostRouter;
