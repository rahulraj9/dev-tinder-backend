const validator = require("validator");
const { ApiError } = require("../utils/ApiError");

const validateSignUpData = (req, res, next) => {
  try {
    const { firstName, lastName, emailId, password } = req.body;

    if (!firstName || !lastName) throw new Error("Name is not valid");
    else if (firstName.length < 4 || firstName.length > 25)
      throw new Error("First name length should be between 4-25");
    else if (!validator.isStrongPassword(password))
      throw new Error("Password Length must be 8 Character");
    else if (!validator.isEmail(emailId)) throw new Error("Email is not Valid");
    else {
      next();
    }
  } catch (error) {
    return next(new ApiError(400, error.message));
  }
};

module.exports = { validateSignUpData };
