const router = require("express").Router();
const { validateToken } = require("../middlewares/validateToken.middleware");
const { ConnectionRequest } = require("../models/connectionRequest.model");

router.get("/requests/received", validateToken, async (req, res) => {
  try {
    const loggedInUser = req.user;
    const allRequest = await ConnectionRequest.find({
      toUserId: loggedInUser.id,
      status: "intrested",
    }).populate("fromUserId", [
      "firstName",
      "lastName",
      "photoUrl",
      "about",
      "skills",
    ]);
    return res
      .status(200)
      .send({ message: "Fetched sucessfully", data: allRequest });
  } catch (error) {
    return res.status(400).send({ message: "Bad request" + error.message });
  }
});

module.exports = router;
