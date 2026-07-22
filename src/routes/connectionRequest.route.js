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
    if (fromUserId.toString() === toUserId) {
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

router.patch("/review/:status/:requestID", validateToken, async (req, res) => {
  try {
    const { requestID, status } = req.params;
    const loggedInUser = req.user;
    const ALLOWED_STATUS = ["accepted", "rejected"];
    const isReqAllowed = ALLOWED_STATUS.includes(status);
    if (!isReqAllowed) {
      return res.status(400).send({
        message: "invalid status",
      });
    }
    const connectionRequest = await ConnectionRequest.findOne({
         _id: requestID ,
        status: "intrested" ,
        toUserId: loggedInUser.id ,
    });
    if (!connectionRequest) {
      return res.status(404).send({
        message: "connection request not found",
      });
    }
    connectionRequest.status = status
    await connectionRequest.save()
    return res.status(200).send({
      message: `Request ${status} sucessfully`,
    });
  } catch (error) {
    return res
      .status(400)
      .send({ message: "Something went Wrong " + error.message });
  }
});

module.exports = router;
