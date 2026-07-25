const { User } = require("../models/user.model");
const bcrypt = require("bcrypt");
const { ApiError } = require("../utils/ApiError");

const signUp = async (data) => {
  const { firstName, lastName, emailId, password, age, gender } = data;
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
  return user;
};

const signIn = async (data) => {
  const { password, emailId } = data;
  const user = await User.findOne({ emailId: emailId });
  if (!user) throw new ApiError(401, "Invalid Email or Password");
  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) throw new ApiError(401, "Invalid Email or Password");
  return user;
};

module.exports = {
  signUp,
  signIn,
};
