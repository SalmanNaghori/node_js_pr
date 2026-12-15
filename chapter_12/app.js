// Core Module
const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");

// localRoute
const userRouter = require("./routes/userRouter");
const { hostRouter } = require("./routes/hostRouter");
const rootDir = require("./utils/path_util");

const app = express();

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.urlencoded());
app.use(userRouter);
app.use("/host", hostRouter);

app.use(express.static(path.join(rootDir, "public")));

app.use((req, res, next) => {
  res.status(404).sendFile(path.join(rootDir, "views", "404.html"));
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Server is running on address http://localhost:${PORT}`);
});
