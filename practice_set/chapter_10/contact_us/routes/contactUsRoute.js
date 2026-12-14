// External Module
const express = require("express");

// Core Module
const path = require("path");

// Local Module
const routeDirectory = require("../utils/path_util");

const contactUsRoute = express.Router();

contactUsRoute.get("/contact-us", (req, res, next) => {
  res.sendFile(path.join(routeDirectory, "views", "contactus.html"));
});

contactUsRoute.post("/contact-us", (req, res, next) => {
  res.sendFile(path.join(routeDirectory, "views", "contact_success.html"));
});

module.exports = contactUsRoute;
