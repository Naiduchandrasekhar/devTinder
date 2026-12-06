const express = require("express");

const app = express();

// app.use() is used to handle requests that start with the given path.
// This route works for /test and also for paths like /test/hello.
app.use("/test", (req, res) => {
  console.log("Test the server!");
  res.send("Test the server!");
});


// This route handles all requests that start with /namaste.
// It sends a welcome message as the response.
app.use("/namaste", (req, res) => {
  res.send("Namaste from the server!");
});

// This route uses a regular expression to match URLs.
// The 'b' is optional, so both /abc and /ac will match this route.
app.get(/^\/ab?c$/, (req, res) => {
  res.send({ firstName: "Chandra", lastName: "Sekhar" });
});

// req.query is used to get values from the URL after the '?' symbol.
// Example: /user?name=Chandra&age=25
// We can access these values using req.query.name and req.query.age.
app.get("/user", (req, res) => {
  console.log(req.query);
  res.send({ firstName: "Chandra", lastName: "Sekhar" });
});

// Route parameters are used to get values directly from the URL.
// ':id', ':name', and ':password' are dynamic values.
// Example: /user/101/Chandra/12345
// We can access these values using req.params.id, req.params.name, etc.
app.get("/user/:id/:name/:password", (req, res) => {
  console.log(req.params);
  res.send({ fname: "Alekhya", lname: "Kotnana" });
});

// app.post() is used to handle POST requests.
// POST requests are commonly used to send data from the client to the server.
// To read JSON data from the request, use express.json() middleware.
app.post("/userData", (req, res) => {
  res.send("User Details received successfully!");
});

app.delete("/deleteUser", (req, res) => {
  console.log("User deleted successfully!");
  res.send("User deleted successfully!");
});

// This is the default route or fallback route.
// If no route above matches the requested URL, this route handles it.
// Keep this route at the bottom of your code.
app.use("/", (req, res) => {
  res.send("Dashboard Page from the server!");
});

// Starts the server on port 3000.
// Once the server starts, the message will be displayed in the terminal.
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
