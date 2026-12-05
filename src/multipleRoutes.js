
const express = require("express");
const app = express();

// We can pass multiple middleware functions to a single route.
// Whenever someone accesses "/route1", these functions will execute
// one after another in the order we have written them.

app.use(
  "/route1",

  (req, res, next) => {
    // First middleware function
    console.log("Route 1 accessed!");
    res.send("Route 1 first response");
    // next() tells Express to move to the next middleware function.
    // next();
  },

  (req, res, next) => {
    // Second middleware function
    console.log("Route 2 accessed!");

    // Again, next() moves control to the next middleware.
    next();
  },

  (req, res, next) => {
    // Third middleware function
    console.log("Route 3 accessed!");

    // res.send() sends the response back to the client.
    // Once the response is sent, the request is considered completed.
    res.send("Route 3 third response");

    // Calling next() after sending the response is unnecessary here.
    // We should not pass control to another middleware after sending
    // the final response unless there is a specific reason.
  },
);

// Start the server on port 7777
app.listen(7777, () => {
  console.log("Server is running on port 7777");
});


