const router = require("express").Router();
const { sendRequest, reviewRequest } = require("../controller/connectionRequest.controller");
const { validateToken } = require("../middlewares/validateToken.middleware");
const { ConnectionRequest } = require("../models/connectionRequest.model");
const { User } = require("../models/user.model");

router.post("/send/:status/:toUserId", validateToken, sendRequest);

router.patch("/review/:status/:requestID", validateToken,reviewRequest);

module.exports = router;
