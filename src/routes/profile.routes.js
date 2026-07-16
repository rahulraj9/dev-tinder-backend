const router = require("express").Router();
const { validateToken } = require("../middlewares/validateToken.middleware");
const bcrypt = require("bcrypt");
const {
  PasswordValidation,
} = require("../middlewares/Password.Validation.middleware");
const { User } = require("../models/user.model");

router.get("/profile-details", validateToken, async (req, res) => {
  try {
    const { user } = req;
    return res.status(200).send({
      message: "fetched sucessfully",
      data: user,
    });
  } catch (error) {
    return res
      .status(400)
      .send({ message: "Something went Wrong " + error.message });
  }
});

router.patch("/edit", validateToken, async (req, res) => {
  try {
    const ALLOWEDEUPDATE = [
      "firstName",
      "lastName",
      "age",
      "gender",
      "photoUrl",
      "about",
      "skills",
    ];
    const data = req.body;
    const id = req.user;
    const isUpdateAllowed = Object.keys(data).every((k) =>
      ALLOWEDEUPDATE.includes(k),
    );
    if (!isUpdateAllowed)
      return res.status(400).send({ message: "Bad request" });
    else {
      const user = await User.findByIdAndUpdate(id, data, {
        returnDocument: "after",
      });
      res.status(200).send({ message: "Update sucessfully", data: user });
    }
  } catch (error) {
    return res
      .status(400)
      .send({ message: "Something went Wrong " + error.message });
  }
});

router.patch(
  "/change-password",
  validateToken,
  PasswordValidation,
  async (req, res) => {
    try {
      const { id, password } = req.user;
      const data = req.body;
      const ALLOWEDUPDATE = ["password"];
      const isUpdateAllowed = Object.keys(data).every((k) =>
        ALLOWEDUPDATE.includes(k),
      );
      if (!isUpdateAllowed) {
        return res.status(400).send({ message: "Bad request" });
      }
      const isPasswordMatched = await bcrypt.compare(data.password, password);
      if (isPasswordMatched) {
        return res.status(400).send({
          message: "New Password must be different from old Password",
        });
      }
      const hashedpassword = await bcrypt.hash(data.password, 10);
      const user = await User.findByIdAndUpdate(
        id,
        { password: hashedpassword },
        { returnDocument: "after" },
      );
      if (!user) {
        return res
          .status(400)
          .send({ message: "Something went Wrong " });
      }
      return res.status(200).send({ message: "Password update sucessfully" });
    } catch (error) {
      return res
        .status(400)
        .send({ message: "Something went Wrong " + error.message });
    }
  },
);

module.exports = router;
