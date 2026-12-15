const express = require("express");
const app = express();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/database");
const User = require("./models/user");
const { validateSignUpData } = require("./utils/validation");
const { userAuth } = require("./Middleware/auth");
const user = require("./models/user");

app.use(express.json());
app.use(cookieParser());

// POST - Creates and saves a new user
app.post("/signup", async (req, res) => {
  validateSignUpData(req);

  const {
    firstName,
    lastName,
    email,
    password,
    age,
    gender,
    about,
    phoneNumber,
    photoUrl,
    hobbies,
  } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const user = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      age,
      gender,
      phoneNumber,
      photoUrl,
    });
    await user.save();
    res.send("User saved successfully!");
  } catch (error) {
    res.status(500).send("Error saving" + error.message);
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const isUser = await User.findOne({ email });
    if (!isUser) {
      throw new Error("Invalid Credentials");
    }
    const isPasswordValid = await isUser.validatePassword(password)
    if (!isPasswordValid) {
      throw new Error("Password is invalid");
    } else {
      const token = await isUser.getJWT()
      res.cookie("token", token, {
        expires: new Date(Date.now() + 8 * 3600000),
      });
      res.send("You have Login successfully");
    }
  } catch (error) {
    res.status(400).send("Error :" + error.message);
  }
});

app.get("/profile", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send(user);
  } catch (error) {
    res.status(500).send("error profile" + error.message);
  }
});

app.get("/sentConnectionRequest", userAuth, async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      throw new Error(" Error in user");
    }
    res.send(user.firstName + " sent you a connection request");
  } catch (error) {
    res.status(400).send("error in" + error.message);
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
    const allowedUpdates = ["about", "lastName", "photoUrl", "hobbies"];

    const isUpdateAllowed = Object.keys(updatedData).every((k) =>
      allowedUpdates.includes(k),
    );
    if (!isUpdateAllowed) {
      throw new Error("Update Not Allowed");
    }

    const updatesUser = await User.findByIdAndUpdate(user, updatedData, {
      runValidators: true,
    });
    if (!updatesUser) {
      return res.status(404).send("User not found");
    } else {
      res.send("User updated successfully");
    }
  } catch (error) {
    res.status(500).send("Error updating user " + error.message);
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
