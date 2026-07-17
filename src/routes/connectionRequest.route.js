const router = require("express").Router();
const { validateToken } = require("../middlewares/validateToken.middleware");
const { ConnectionRequest } = require("../models/connectionRequest.model");
const { User } = require("../models/user.model");

router.post("/send/:status/:toUserId", validateToken, async (req, res) => {
  try {
    const fromUserId = req.user._id;
    const { status, toUserId } = req.params;

    const ALLOWED_STATUS = ["intrested", "ignored"];

    if (!ALLOWED_STATUS.includes(status)) {
      return res.status(400).send({
        message: "Bad request status",
      });
    }

    if (fromUserId === toUserId) {
      return res.status(400).json({
        message: "Bad request",
      });
    }

    const isToUserExists = await User.findOne({ _id: toUserId });
    if (!isToUserExists)
      return res.status(404).json({ message: "Bad request user not found" });

    const existingConnectionRequest = await ConnectionRequest.findOne({
      $or: [
        {
          fromUserId,
          toUserId,
        },
        {
          fromUserId: toUserId,
          toUserId: fromUserId,
        },
      ],
    });
    if (existingConnectionRequest) {
      return res.status(400).json({
        message: "Bad Request connection already exists",
      });
    }
    const connectionRequestPayload = {
      fromUserId,
      toUserId,
      status,
    };
    const sendRequest = await ConnectionRequest.create(
      connectionRequestPayload,
    );
    res.status(200).json({
      message: `Connection request ${status} successfully.`,
      data: sendRequest,
    });
  } catch (error) {
    return res
      .status(400)
      .send({ message: "Something went Wrong " + error.message });
  }
});

module.exports = router;
