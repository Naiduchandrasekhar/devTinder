const express = require("express");
const app = express();
const connectDB = require("./config/database");
const User = require("./models/user");

app.post("/signup", async (req, res, next) => {
  try {
    const user = new User({
      firstName: "Chandra",
      lastName: "Sekhar",
      email: "chandu@gmail.com",
      password: "12345",
      age: 25,
      gender: "Male",
    });
    await user.save();
    res.send("User saved successfully!");
  } catch (error) {
    console.error("Error saving user:", error);
    res.status(500).send("Error saving user");
  }
});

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
