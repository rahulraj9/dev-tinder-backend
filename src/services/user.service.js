const { ConnectionRequest } = require("../models/connectionRequest.model");
const { User } = require("../models/user.model");
const { ApiError } = require("../utils/ApiError");

const requestRecived = async (payload) => {
  const { loggedInUserId } = payload;
  const allRequest = await ConnectionRequest.find({
    toUserId: loggedInUserId,
    status: "interested",
  }).populate("fromUserId", [
    "firstName",
    "lastName",
    "photoUrl",
    "about",
    "skills",
  ]);
  return allRequest;
};

const getAllConnection = async (payload) => {
  const { loggedInUserId } = payload;
  const connectionRequest = await ConnectionRequest.find({
    $or: [
      { toUserId: loggedInUserId, status: "accepted" },

      { fromUserId: loggedInUserId, status: "accepted" },
    ],
  })
    .populate("fromUserId", "firstName lastName gender age skills")
    .populate("toUserId", "firstName lastName gender age skills");

  if (!connectionRequest) throw new ApiError("404", "No connection Request");
  const data = connectionRequest.map((user) => {
    if (loggedInUserId === user.fromUserId.id) {
      return user.toUserId;
    } else return user.fromUserId;
  });
  return data;
};

const getFeed = async (payload) => {
  const { loggedInUserId, page, limit } = payload;
  const skip = (page - 1) * 10;
  const connectionRequest = await ConnectionRequest.find({
    $or: [{ toUserId: loggedInUserId }, { fromUserId: loggedInUserId }],
  });
  const hideUser = new Set();
  connectionRequest.forEach((item) => {
    hideUser.add(item.toUserId.toString());
    hideUser.add(item.fromUserId.toString());
  });
  const feedData = await User.find({
    $and: [{ _id: { $nin: [...hideUser] } }, { _id: { $ne: loggedInUserId } }],
  })
    .select("firstName lastName gender")
    .skip(skip)
    .limit(limit); //select("value1 value2 value3 ")  is used to specify which fields should be returned from the database.
  return feedData;
};

module.exports = {
  requestRecived,
  getAllConnection,
  getFeed,
};
