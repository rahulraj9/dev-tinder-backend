const express = require("express");
const { dbConnect } = require("./config/dbConfig");

const cookieParser = require("cookie-parser");
const { errorMiddleWare } = require("./middlewares/error.middleware");
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/auth",require("./routes/auth.routes"))

app.use("/profile",require("./routes/profile.routes"))

app.use("/connection",require("./routes/connectionRequest.route"))

app.use("/user",require("./routes/user.routes"))

app.use(errorMiddleWare)

const serverStart = async () => {
  try {
    await dbConnect();
    app.listen(3000, () => {
      console.log("server Started...");
    });
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};
serverStart();
