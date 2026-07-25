const userServices = require("../services/user.service");

const requestRecived = async (req, res, next) => {
  try {
    const loggedInUserId = req.user.id;
    const payload = { loggedInUserId };
    const requestData = await userServices.requestRecived(payload);
    return res.status(200).json({
      data: requestData,
    });
  } catch (error) {
    next(error);
  }
};

const getAllConnection = async (req, res, next) => {
  try {
    const loggedInUserId = req.user.id;
    const payload = { loggedInUserId };
    const allConnections = await userServices.getAllConnection(payload);
    return res.status(200).json({
      data: allConnections,
    });
  } catch (error) {
    next(error);
  }
};

const getFeed = async (req, res, next) => {
  try {
    const loggedInUserId = req.user.id;
    const page = parseInt(req.query._page) || 1;
    let limit = Math.min(parseInt(req.query._limit) || 2, 50);

    const payload = { loggedInUserId,page,limit };
    const getFeedData = await userServices.getFeed(payload);
    return res.status(200).json({
      data: getFeedData,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  requestRecived,
  getAllConnection,
  getFeed,
};
