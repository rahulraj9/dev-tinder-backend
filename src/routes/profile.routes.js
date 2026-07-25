const router = require("express").Router();
const { validateToken } = require("../middlewares/validateToken.middleware");

const {
  PasswordValidation,
} = require("../middlewares/Password.Validation.middleware");
const {
  profileDetails,
  editProfileDetails,
  changePassword,
} = require("../controller/profile.controller");



router.get("/profile-details", validateToken, profileDetails);

router.patch("/edit", validateToken, editProfileDetails);

router.patch(
  "/change-password",
  validateToken,
  PasswordValidation,
  changePassword,
);

module.exports = router;
