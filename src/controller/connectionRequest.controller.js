const connectionRequestService = require("../services/connectionRequest.service");
const sendRequest = async (req, res, next) => {
  try {
    const fromUserId = req.user.id;
    const { status, toUserId } = req.params;
    const payload = {
      fromUserId,
      status,
      toUserId,
    };
    const requestStatus = await connectionRequestService.sendRequest(payload);
    return res.status(201).json({
      data: requestStatus,
    });
  } catch (error) {
    next(error);
  }
};
const reviewRequest = async (req, res, next) => {
  try {
    const { requestID, status } = req.params;
    const loggedInUserId = req.user.id;
    const payload = {requestID, status,loggedInUserId}
    const reviewRequest = await connectionRequestService.reviewRequest(payload)
    return res.status(200).json({
        message:`Request ${status} sucessfully`
    })
  } catch (error) {
    next(error);
  }
};

module.exports = {
  sendRequest,
  reviewRequest,
};
