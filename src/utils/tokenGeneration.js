const jwt = require("jsonwebtoken")
const tokenGeneration = (payload) => {
  const { id } = payload;
  const token = jwt.sign({ _id: id }, "Dev@tinder004$", { expiresIn: "1d" });
  return token;
};

module.exports = {tokenGeneration}