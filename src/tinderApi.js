const express = require("express");
const app = express();
const connectDB = require("./config/database");
const User = require("./models/user");
app.use(express.json());


// POST - Creates and saves a new user
app.post("/signup", async (req, res) => {
  // Handle signup logic here
  const data = req.body;
  try {
    const user = new User(data);
    await user.save();
    res.send("User saved successfully!");
  } catch (error) {
    console.error("Error saving user:", error);
    res.status(500).send("Error saving user");
  }
});

// GET - Fetches all users from the database
app.get("/getAllUsers", async (req, res) => {
  try {
    const users = await User.find();
    res.send(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).send("Error fetching users");
  }
});

// GET - Fetches a user by ID
app.get("/getByUserId", async (req, res) => {
  const userId = req.body.userId;
  try {
    const user = await User.findById(userId);
    res.send(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).send("Error fetching user");
  }
});

// GET - Fetches a user by email
app.get("/getUserByEmail", async (req, res) => {
  const email = req.body.email;
  try {
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(404).send("User not found");
    } else {
      res.send(user);
    }
  } catch (error) {
    console.error("Error fetching user by email:", error);
    res.status(500).send("Error fetching user by email");
  }
});

// PATCH - Updates a user by ID
app.patch("/updateUser", async (req, res) => {
  const user = req.body.userId;
  const updatedData = req.body.updatedData;
  try {
    const updatesUser = await User.findByIdAndUpdate(user, updatedData);
    res.send("User updated successfully");
    if (!updatesUser) {
      return res.status(404).send("User not found");
    } else {
      res.send("User updated successfully");
    }
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).send("Error updating user");
  }
});

// PATCH - Updates a user by email
app.patch("/updateUserByEmail", async (req, res) => {
  const email = req.body.email;
  const updateData = req.body.updatedData;
  try {
    const updatedUser = await User.findOneAndUpdate({ email }, updateData);
    if (!updatedUser) {
      return res.status(404).send("User not found");
    } else {
      res.send("User updated successfully");
    }
  } catch (error) {
    console.error("Error updating user by email:", error);
    res.status(500).send("Error updating user by email");
  }
});

// DELETE - Deletes a user by ID
app.delete("/deleteUser", async (req, res) => {
  const user = req.body.userId;
  try {
    const deletedUser = await User.findByIdAndDelete(user);
    if (!deletedUser) {
      return res.status(404).send("User not found");
    } else {
      res.send("User deleted successfully");
    }
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).send("Error deleting user");
  }
});

// DATABASE - Connects to MongoDB and starts the server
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
