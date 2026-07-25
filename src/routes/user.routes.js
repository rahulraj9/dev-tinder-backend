const router = require("express").Router();
const { requestRecived, getAllConnection, getFeed } = require("../controller/user.controller");
const { validateToken } = require("../middlewares/validateToken.middleware");
const { ConnectionRequest } = require("../models/connectionRequest.model");
const { User } = require("../models/user.model");

router.get("/requests/received", validateToken,requestRecived);

router.get("/requests/connection", validateToken, getAllConnection);

router.get("/feed", validateToken,getFeed);

module.exports = router;
