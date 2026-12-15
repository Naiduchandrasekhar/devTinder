const jwt = require("jsonwebtoken");
const User = require("../models/user");

const adminAuth = (req, res, next) => {
  const token = "xyz";
  const isAdminAuthroized = token === "xyz";
  if (!isAdminAuthroized) {
    res.status(403).send("Unauthorized access");
  } else {
    console.log("Authorized access granted!");
    next();
  }
};

const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      throw new Error("Token is not valid");
    }
    const decodedUser = await jwt.verify(token, "devTinder@123");
    const { _id } = decodedUser;
    const user = await User.findById(_id);
    if(!user){
        throw new Error("User not found");
    }
    req.user = user
    next();
  } catch (error) {
    res.status(400).send("Error User" + error.message);
  }
};

module.exports = { adminAuth, userAuth };
