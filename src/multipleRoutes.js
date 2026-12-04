const express = require("express");
const app = express();

app.use(
  "/route1",
  (req, res, next) => {
    console.log("Route 1 accessed!");
    //   res.send("Route 1 response");
    next();
  },
  (req, res, next) => {
    console.log("Route 2 accessed!");
    next();
    // res.send("Route 2 second response");
  },
  (req, res, next) => {
    console.log("Route 3 accessed!");
    res.send("Route 3 third response");
    next();
  },
);

app.listen(7777, () => {
  console.log("Server is running on port 7777");
});
