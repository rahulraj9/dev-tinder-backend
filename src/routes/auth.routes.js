const router = require("express").Router();
const {
  validateSignUpData,
} = require("../middlewares/validateSignup.middleware");
const {
  validateLoginData,
} = require("../middlewares/validatelogin.middleware");

const { signUp, signIn, signOut } = require("../controller/auth.controller");

router.post("/sign-up", validateSignUpData, signUp);

router.post("/login", validateLoginData, signIn);

router.get("/logout", signOut);

module.exports = router;
