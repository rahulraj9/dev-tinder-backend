const { User } = require("../models/user.model");
const { ApiError } = require("../utils/ApiError");
const bcrypt = require("bcrypt");

const editProfileDetails = async (payload) => {
  const ALLOWEDEUPDATE = [
    "firstName",
    "lastName",
    "age",
    "gender",
    "photoUrl",
    "about",
    "skills",
  ];
  const data = payload.data;
  const id = payload.id;
  const isUpdateAllowed = Object.keys(data).every((k) =>
    ALLOWEDEUPDATE.includes(k),
  );
  if (!isUpdateAllowed) throw new ApiError(400, "Bad Request");
  const user = await User.findByIdAndUpdate(id, data, {
    new: true,
  });
  return user;
};

const changePassword = async (payload) => {
  const { id, password, data } = payload;
  const ALLOWEDUPDATE = ["password"];
  const isUpdateAllowed = Object.keys(data).every((k) =>
    ALLOWEDUPDATE.includes(k),
  );
  if (!isUpdateAllowed) throw new ApiError(400, "Bad Request");
  const isPasswordMatched = await bcrypt.compare(data.password, password);
  if (isPasswordMatched)
    throw new ApiError(400, "New Password must be different from old Password");
  const hashedpassword = await bcrypt.hash(data.password, 10);
  const user = await User.findByIdAndUpdate(
    id,
    { password: hashedpassword },
    { new: true },
  );
  if (!user) throw new ApiError("404", "User not existed");
  return user;
};

module.exports = {
  editProfileDetails,
  changePassword,
};
