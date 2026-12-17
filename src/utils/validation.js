const validator = require("validator")

const validateSignUpData = (req) => {
  const {firstName, lastName, email, password} = req.body;

  if(!firstName || !lastName){
     throw new Error("Name is not valid");
  } else if(firstName.length < 4 || firstName.length > 50){
    throw new Error("Name should be 4-50 charachters")
  } else if(!validator.isStrongPassword(password)){
    throw new Error("Please enter a strong passwords")
  }
}

const validateEditData = (req) => {
  const allowedEditFields = ["firstName", "lastName", "photoUrl", "about", "hobbies"]

  const isEditAllowed = Object.keys(req.body).every(field => allowedEditFields.includes(field))
  return isEditAllowed
}

module.exports = {validateSignUpData, validateEditData}