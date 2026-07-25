const router = require("express").Router();
const {
  validateSignUpData,
} = require("../middlewares/validateSignup.middleware");
const {
  validateLoginData,
} = require("../middlewares/validatelogin.middleware");
const bcrypt = require("bcrypt");
const { User } = require("../models/user.model");
const { tokenGeneration } = require("../utils/tokenGeneration");
const { ApiError } = require("../utils/ApiError");

router.post("/sign-up", validateSignUpData, async (req, res, next) => {
  try {
    const { firstName, lastName, emailId, password, age, gender } = req.body;
    const hashPassword = await bcrypt.hash(password, 10);
    const userPayload = {
      firstName,
      lastName,
      emailId,
      age,
      gender,
      password: hashPassword,
    };
    const user = await User.create(userPayload);
    res.status(200).send({ message: "user created sucessfully" });
  } catch (error) {
    return next(new ApiError(400, error.message));
  }
});

router.post("/login", validateLoginData, async (req, res, next) => {
  try {
    const { password, emailId } = req.body;
    const user = await User.findOne({ emailId: emailId });
    if (user) {
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (isValidPassword) {
        const jwtTokenPayload = {
          id: user.id,
        };
        const token = tokenGeneration(jwtTokenPayload);
        res.cookie("token", token, {
          expires: new Date(Date.now() + 1 * 3600000),
        });
        return res.status(200).send({
          message: "login sucessfully",
          data: user,
        });
      } else {
        return next(new ApiError(401, "Unauthorized User"));
      }
    } else {
      return next(new ApiError(401, "Unauthorized User"));
    }
  } catch (error) {
    return next(new ApiError(400, error.message));
  }
});

router.get("/logout", async (req, res, next) => {
  try {
    res.clearCookie("token");
    return res.status(200).send({ message: "Logout sucessfully" });
  } catch (error) {
    return next(new ApiError(400, error.message));
  }
});
module.exports = router;
