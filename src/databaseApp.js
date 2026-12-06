const express = require("express");
const app = express();

const connectDB = require("./config/database");

// Connect to the database
connectDB()
  .then(() => {
    console.log("Connected to the database successfully!");
    app.listen(7777, () => {
      console.log("Server is running on port 7777");
    });
  })
  .catch((error) => {
    console.error("Error connecting to the database:", error);
  });

app.get("/databaseTest", (req, res) => {
  console.log("Database test route accessed!");
  res.send("Database test route response");
});

app.get("/", (req, res) => {
  res.send("Express is working!");
});
