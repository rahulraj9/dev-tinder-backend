const jwt = require("jsonwebtoken");
const { User } = require("../models/user.model");
const tokenGeneration = (payload) => {
  const { id } = payload;
  const token = jwt.sign({ _id: id }, "Dev@tinder004$", { expiresIn: "1d" });
  return token;
};

const validateToken = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      return res
        .status(401)
        .send({ message: "unauthorized user please login again" });
    }
    const decoded  = jwt.verify(token, "Dev@tinder004$");
    const { _id } = decoded ;
    const user = await User.findById(_id);
    if (!user) {
      return res.status(404).send({ message: "User not found" });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(400).send({ message: error.message });
  }
};

module.exports = { tokenGeneration, validateToken };
