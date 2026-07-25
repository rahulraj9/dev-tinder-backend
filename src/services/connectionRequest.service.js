const { ConnectionRequest } = require("../models/connectionRequest.model");
const { User } = require("../models/user.model");
const { ApiError } = require("../utils/ApiError");

const sendRequest = async (payload) => {
  const { fromUserId, status, toUserId } = payload;
  const ALLOWED_STATUS = ["interested", "ignored"];
  if (!ALLOWED_STATUS.includes(status))
    throw new ApiError(400, "Bad Request Status");
  if (fromUserId=== toUserId)
    throw new ApiError(400, "Bad Request Status");
  const isToUserExists = await User.findOne({ _id: toUserId });
  if (!isToUserExists) throw new ApiError(404, "User Not found");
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
  if (existingConnectionRequest)
    throw new ApiError(400, "Bad request Connection already exist");
  const connectionRequestPayload = {
    fromUserId,
    toUserId,
    status,
  };
  const sendRequest = await ConnectionRequest.create(connectionRequestPayload);
  return sendRequest;
};

const reviewRequest = async (payload) => {
  const { requestID, status, loggedInUserId } = payload;
  const ALLOWED_STATUS = ["accepted", "rejected"];
  const isReqAllowed = ALLOWED_STATUS.includes(status);
  if (!isReqAllowed) throw new ApiError(400, "Bad review Status");
  const connectionRequest = await ConnectionRequest.findOne({
    _id: requestID,
    status: "interested",
    toUserId: loggedInUserId,
  });
  if (!connectionRequest) throw new ApiError(404, "Request Not found");
  connectionRequest.status = status;
  const reviewRequest = await connectionRequest.save();
  return reviewRequest
};

module.exports = {
  sendRequest,
  reviewRequest,
};
