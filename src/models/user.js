const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 50,
    },
    lastName: {
      type: String,
    },
    email: {
      type: String,
      unique: true,
      lowercase: true,
      required: true,
      trim: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("The provided email is invalid");
        }
      },
    },
    password: {
      type: String,
      required: true,
      validate(value) {
        if (!validator.isStrongPassword(value)) {
          throw new Error("Please provide a strong password.");
        }
      },
    },
    age: {
      type: Number,
      min: 18,
      required: true,
    },
    gender: {
      type: String,
      required: true,
      validate(value) {
        if (
          !["male", "female", "other"].includes(value?.trim().toLowerCase())
        ) {
          throw new Error("Gender must be either male, female, or other");
        }
      },
    },
    about: {
      type: String,
      default: "This is a default about me description.",
    },
    phoneNumber: {
      required: true,
      type: Number,
    },
    photoUrl: {
      type: String,
    },
    hobbies: {
      type: [String],
      validate(value) {
        if (value.length > 3) {
          throw new Error("You can add a maximum of 3 hobbies.");
        }
      },
    },
  },
  {
    timestamps: true,
  },
);

userSchema.methods.getJWT = async function () {
  const user = this;
  const token = await jwt.sign({ _id: user._id }, "devTinder@123", {
    expiresIn: "7d",
  });
  return token;
};

userSchema.methods.validatePassword = async function(passwordGivenByUser){
   const user = this;
   const isPasswordValid = await bcrypt.compare(passwordGivenByUser, user.password);
   return isPasswordValid
}

module.exports = mongoose.model("User", userSchema);
