const express = require("express");
const authRouter = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/user");
const { validateSignUpData } = require("../utils/validation");
const { userAuth } = require("../Middleware/auth");

// POST - Creates and saves a new user
authRouter.post("/signup", async (req, res) => {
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

authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const isUser = await User.findOne({ email });
    if (!isUser) {
      throw new Error("Invalid Credentials");
    }
    const isPasswordValid = await isUser.validatePassword(password);
    if (!isPasswordValid) {
      throw new Error("Password is invalid");
    } else {
      const token = await isUser.getJWT();
      res.cookie("token", token, {
        expires: new Date(Date.now() + 8 * 3600000),
      });
      res.send(isUser.firstName + " You have Login successfully");
    }
  } catch (error) {
    res.status(400).send("Error :" + error.message);
  }
});

authRouter.post("/logout", userAuth, async (req, res) => {
  const name = req.user.firstName;
  res.clearCookie("token", null, { expires: new Date(Date.now()) });
  res.send(name + " you have logout successfully");
});

module.exports = authRouter;
