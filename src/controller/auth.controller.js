const authService = require("../services/auth.service");
const { ApiError } = require("../utils/ApiError");
const { tokenGeneration } = require("../utils/tokenGeneration");

const signUp = async (req, res, next) => {
  try {
    const user = await authService.signUp(req.body);
    return res.status(201).json({
      data: user,
    });
  } catch (error) {
    return next(new ApiError(400, error.message));
  }
};

const signIn = async (req, res, next) => {
  try {
    const user = await authService.signIn(req.body);
    const jwtTokenPayload = {
      id: user.id,
    };
    const token = tokenGeneration(jwtTokenPayload);
    res.cookie("token", token, {
      expires: new Date(Date.now() + 1 * 3600000),
    });
    return res.status(200).send({
      message: "Login Successfully",
      data: user,
    });
  } catch (error) {
    return next(error);
  }
};

const signOut = async (req, res, next) => {
  try {
    res.clearCookie("token");
    return res.status(200).send({ message: "Logout sucessfully" });
  } catch (error) {
    return next(new ApiError(400, error.message));
  }
};

module.exports = { signUp, signIn, signOut };
