// External Module
const express = require("express");

// core
const path = require("path");

// Local Module
const rootDir = require("./utils/path_util");
const homeRoute = require("./routes/homeRoute");
const contactUsRoute = require("./routes/contactUsRoute");

const app = express();

app.use(express.urlencoded({ extended: false }));

app.use(homeRoute);
app.use(contactUsRoute);

app.use((req, res, next) => {
  res.status(404).sendFile(path.join(rootDir, "views", "404.html"));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on address http://localhost:${PORT}`);
});
