const express = require("express");
const { userAuth } = require("../Middleware/auth");
const { validateEditData } = require("../utils/validation");
const bcrypt = require("bcrypt");
const validator = require("validator");
const profileRouter = express.Router();

profileRouter.get("/profile", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send(user);
  } catch (error) {
    res.status(500).send("error profile" + error.message);
  }
});

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
  try {
    if (!validateEditData(req)) {
      throw new Error(" Invalid Edit request");
    }
    const loggedInUser = req.user;
    const updatedData = req.body;
    Object.keys(updatedData).map((key) => (loggedInUser[key] = req.body[key]));
    loggedInUser.save();
    res.json({
      message: `${loggedInUser.firstName} your account updated succesfully`,
      data: loggedInUser,
    });
  } catch (error) {
    res.status(500).send("error in profile" + error.message);
  }
});

profileRouter.post("/profile/forgotPassword", userAuth, async (req, res) => {
  try {
    const user = req.user;
    const currentPassword = req.body.password;
    const updatedPassword = req.body.updatedPassword;
    const isPasswordValid = await user.validatePassword(currentPassword);
    if (!isPasswordValid) {
      throw new Error("Invalid Password");
    }
      // Validate new password strength
    if (!validator.isStrongPassword(updatedPassword)) {
      return res.status(400).send("Please provide a strong password");
    }
    const hashedPassword = await bcrypt.hash(updatedPassword, 10);
    user.password = hashedPassword;
    await user.save();
    res.send(`${user.firstName} password updated successfully`);
  } catch (error) {
    res.status(500).send("error in edit password " + error.message);
  }
});

module.exports = profileRouter;
