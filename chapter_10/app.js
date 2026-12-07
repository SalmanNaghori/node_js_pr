const express = require("express");
const bodyParser = require("body-parser");

const app = express();

const PORT = 3002;

// app.use((req, res, next) => {
//   console.log("Came in first middleware", req.url, req.method);
//   next();
// });

// app.use((req, res, next) => {
//   console.log("Came in second middleware", req.url, req.method);
//   next();
// });

// app.use((req, res, next) => {
//   console.log("Came in third middleware", req.url, req.method);
//   res.send("<h1>Hello from Express</h1>");
// });

app.get("/", (req, res, next) => {
  console.log("Handling / for GET", req.url, req.method);
  res.send("<h1>Hello from Express</h1>");
});

app.get("/contact-us", (req, res, next) => {
  console.log("Handling / for GET", req.url, req.method);
  res.send(`<h1>Please give your details here</h1>
    <form action="/contact-us" method="POST">
    <input type="text" name="name" placeholder="Enter your name">
    <input type="email" name="email" placeholder="Enter your email">
    <button type="submit">Submit</button>
    </form>
    `);
});

app.use(bodyParser.urlencoded({ extended: false }));

app.post("/contact-us", (req, res, next) => {
  console.log("Handling / for POST", req.url, req.method, req.body);
  // res.send("<h1>Thank you for submitting your details</h1>");
  next();
});

app.post("/contact-us", (req, res, next) => {
  console.log("Handling / for POST", req.url, req.method, req.body);
  res.send("<h1>Thank you for submitting your details</h1>");
});

app.listen(PORT, () => {
  console.log(`Server is running on address http://localhost:${PORT}`);
});
