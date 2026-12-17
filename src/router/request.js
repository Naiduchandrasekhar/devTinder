const express = require("express");
const { userAuth } = require("../Middleware/auth");
const requestRouter = express.Router();

requestRouter.get("/sentConnectionRequest", userAuth, async (req, res) => {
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

module.exports = requestRouter