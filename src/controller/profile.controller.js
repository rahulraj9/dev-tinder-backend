const { ApiError } = require("../utils/ApiError");
const profileServices = require("../services/profile.service");

const profileDetails = async (req, res, next) => {
  try {
    const user = req.user;
    return res.status(200).json({
      data: user,
    });
  } catch (error) {
    return next(new ApiError(400, error.message));
  }
};

const editProfileDetails = async (req, res, next) => {
  try {
    const { id } = req.user;
    const data = req.body;
    const payLoad = { id, data };
    const user = await profileServices.editProfileDetails(payLoad);
    res.status(200).json({ message: "Update sucessfully", data: user });
  } catch (error) {
    next(error);
  }
};

const changePassword = async (req, res, next) => {
  try {
    const { id,password } = req.user;
    const data = req.body;
    const payLoad = {id,password,data}
    const user = await profileServices.changePassword(payLoad)
    return res.status(200).json({user})
  } catch (error) {
    next(error);
  }
};

module.exports = {
  profileDetails,
  editProfileDetails,
  changePassword
};
