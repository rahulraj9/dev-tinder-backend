const validator = require("validator");

const validateLoginData = (req, res, next) => {
  try {
    const { emailId } = req.body;
    if (!emailId || !validator.isEmail(emailId))
      throw new Error("Email is not valid");
    next();
  } catch (error) {
    res.status(400).send({ message: "Something went wrong " + error.message });
  }
};

module.exports = { validateLoginData };
