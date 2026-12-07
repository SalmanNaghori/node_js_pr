// External module
const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use("/", (req, res, next) => {
  console.log("Came in first middleware", req.url, req.method);
  next();
});

app.use((req, res, next) => {
  console.log("Came in second middleware", req.url, req.method);
  res.send("<h1>Hello from Express</h1>");
});

app.use(bodyParser.urlencoded({ extended: false }));

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
