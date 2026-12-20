const express = require("express");
const { userAuth } = require("../Middleware/auth");
const connectionRequest = require("../models/connectionRequest");
const User = require("../models/user");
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

requestRouter.post(
  "/request/send/:status/:toUserId",
  userAuth,
  async (req, res) => {
    try {
      const fromUserId = req.user._id;
      const toUserId = req.params.toUserId;
      const status = req.params.status;

      const allowedStatus = ["interested", "ignored"];

      if (!allowedStatus.includes(status)) {
        return res.status(400).json({
          message: `Invalid status type ${status}`,
        });
      }

      const isToUserExists = await User.findById(toUserId);

      if (!isToUserExists) {
        return res.status(400).json({
          message: "requested user Not exists",
        });
      }

      const existingConnectionRequest = await connectionRequest.findOne({
        $or: [
          { fromUserId, toUserId },
          { fromUserId: toUserId, toUserId: fromUserId },
        ],
      });

      if (existingConnectionRequest) {
        return res.status(400).send({
          message: "Connection request already exists",
        });
      }

      const connectionRequestModel = new connectionRequest({
        fromUserId,
        toUserId,
        status,
      });

      const data = await connectionRequestModel.save();

      res.json({
        message: `${req.user.firstName} ${status} in you`,
        data,
      });
    } catch (error) {
      res.status(400).send("error in " + error.message);
    }
  },
);

requestRouter.post(
  "/request/review/:status/:requestid",
  userAuth,
  async (req, res) => {
    try {
      const { status, requestid } = req.params;
      const loggedInUser = req.user;

      const allowedStatus = ["accepted", "rejected"];

      if (!allowedStatus.includes(status)) {
        return res.status(400).json({ message: "Invalid status type" });
      }

      const request = await connectionRequest.findOne({
        _id: requestid,
        toUserId: loggedInUser._id,
        status: "interested",
      });

      console.log(request);

      if (!request) {
        return res
          .status(404)
          .json({ message: "connection request not found" });
      }

      request.status = status;
      const data = await request.save();

      res.json({
        message: `connection request is ${status}`,
        data,
      });
    } catch (error) {
      res.status(500).send("error in " + error.message);
    }
  },
);

module.exports = requestRouter;
