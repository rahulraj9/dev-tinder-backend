const validator = require("validator");
const validateSignUpData = (req) => {
  const { firstName, lastName, emailId, password } = req.body;
  if (!firstName || !lastName) throw new Error("Name is not valid");
  else if (firstName.length < 4 || firstName.length > 25)
    throw new Error("First name length should be between 4-25");
  else if (password.length < 8 && validator.isStrongPassword(password))
    throw new Error("Password Length must be 8 Character");
  else if (!validator.isEmail(emailId)) throw new Error("Email is not Valid");
};
const validateSignInData = (req) => {
  const { emailId } = req.body;
  if (!validator.isEmail(emailId)) throw new Error("Email is not Valid");
};

module.exports = {
  validateSignUpData,
  validateSignInData,
};
