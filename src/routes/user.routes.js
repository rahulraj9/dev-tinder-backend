const router = require("express").Router();
const { validateToken } = require("../middlewares/validateToken.middleware");
const { ConnectionRequest } = require("../models/connectionRequest.model");
const { User } = require("../models/user.model");

router.get("/requests/received", validateToken, async (req, res) => {
  try {
    const loggedInUser = req.user;
    const allRequest = await ConnectionRequest.find({
      toUserId: loggedInUser.id,
      status: "interested",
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

router.get("/requests/connection", validateToken, async (req, res) => {
  try {
    const loggedInUser = req.user;
    console.log(loggedInUser.id);
    const connectionRequest = await ConnectionRequest.find({
      $or: [
        { toUserId: loggedInUser.id, status: "accepted" },

        { fromUserId: loggedInUser.id, status: "accepted" },
      ],
    })
      .populate("fromUserId", "firstName lastName gender age skills")
      .populate("toUserId", "firstName lastName gender age skills");

    if (!connectionRequest)
      return res.status(404).send({
        message: "no connection request",
      });
    const data = connectionRequest.map((user) => {
      if (loggedInUser.id === user.fromUserId.id) {
        return user.toUserId;
      } else return user.fromUserId;
    });
    return res.status(200).send({
      message: "fetched all request",
      data: data,
    });
    console.log("conn", connectionRequest);
  } catch (error) {
    return res.status(400).send({ message: "Bad request" + error.message });
  }
});

router.get("/feed", validateToken, async (req, res) => {
  try {
    const { id } = req.user;
    const page = parseInt(req.query._page) || 1;
    let limit = Math.min(parseInt(req.query._limit) || 2,50)
    const skip = (page-1) * 10
    const connectionRequest = await ConnectionRequest.find({
      $or: [{ toUserId: id }, { fromUserId: id }],
    });
    const hideUser = new Set();
    connectionRequest.forEach((item) => {
      hideUser.add(item.toUserId.toString());
      hideUser.add(item.fromUserId.toString());
    });
    const feedData = await User.find({
      $and: [{ _id: { $nin: [...hideUser] } }, { _id: { $ne: id } }],
    })
      .select("firstName lastName gender")
      .skip(skip)
      .limit(limit); //select("value1 value2 value3 ")  is used to specify which fields should be returned from the database.

    res.send({ message: "Fetched Sucessfully", data: feedData });
  } catch (error) {
    return res
      .status(500)
      .send({ message: "something went Wrong " + error.message });
  }
});

module.exports = router;
