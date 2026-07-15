const router = require("express").Router();
const { validateToken } = require("../middlewares/validateToken.middleware");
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


module.exports=router