const express = require("express");
const app = express();
const port = 3000;
const ExpressError = require("./ExpressError");

//middleware
// app.use((req, res, next) => {
//   console.log("1st middleware called");
//   next();
// });

// app.use((req, res, next) => {
//   console.log("2st middleware called");
//   next();
// });

// app.use((req, res, next) => {
//   req.time = new Date(Date.now());
//   console.log(req.method, req.hostname, req.path, req.time);
//   next();
// });

// app.use("/help", (req, res, next) => {
//   console.log("middleware for help");
//   next();
// });

const tokenCheck = (req, res, next) => {
  let { token } = req.query;
  if (token === "tokenkey") {
    next();
  }
  throw new ExpressError(401, "ACCESS DENIED !!!");
};

app.get("/err", (req, res) => {
  abcd = abcd;
});

// app.use((err, req, bres, next) => {
//   console.log("-----ERROR 2-----");
//   next(err);
// });

app.get("/api", tokenCheck, (req, res) => {
  res.send("data");
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/help", (req, res) => {
  res.send("help me");
});

//404 error
// app.use((req, res) => {
//   res.status(404).send("404 not found");
// });

app.use((err, req, res, next) => {
  console.log("-----ERROR-----");
  let { status = 500, message = "Nigga g" } = err;
  res.status(status).send(message);
});

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
