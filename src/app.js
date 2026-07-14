const express = require("express");
const { dbConnect } = require("./config/dbConfig");

const { validateToken, tokenGeneration } = require("./middlewares/auth");

const { User } = require("./models/user.model");
const {
  validateSignUpData,
  validateSignInData,
} = require("./utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const app = express();

app.use(express.json());
app.use(cookieParser());

app.post("/signUp", async (req, res) => {
  try {
    validateSignUpData(req);
    const { password, firstName, lastName, emailId } = req.body;
    const hashPassword = await bcrypt.hash(password, 10);
    const data = {
      firstName,
      lastName,
      emailId,
      password: hashPassword,
    };
    const user = new User(data);
    await user.save();
    return res.status(201).send({
      message: "saved Sucessfully",
    });
  } catch (error) {
    return res.status(400).send({
      message: "Something went wrong " + error.message,
    });
  }
});

app.post("/login", async (req, res) => {
  try {
    validateSignInData(req);
    const { emailId, password } = req.body;
    const user = await User.findOne({ emailId });
    if (!user) throw new Error("Invalid user");
    const checkPassword = await bcrypt.compare(password, user?.password);
    const tokenPayload = {
      id: user._id,
    };
    if (checkPassword) {
      const token = tokenGeneration(tokenPayload);
      res.cookie("token", token,{expires:new Date(Date.now()+1*3600000)});
      return res.status(200).send({
        message: "Login Sucessfully",
      });
    } else {
      return res.status(401).send({
        message: "Invalid cred",
      });
    }
  } catch (error) {
    return res.status(400).send({
      message: "Something went Wrong " + error.message,
    });
  }
});

app.get("/profile", validateToken, async (req, res) => {
  try {
    const { user } = req;
    return res.status(200).send({
      message: "fetched sucessfully",
      data: user,
    });
  } catch (error) {
    return res.status(400).send({
      message: "Something went wrong " + error.message,
    });
  }
});

app.get("/user", async (req, res) => {
  try {
    const { emailId } = req.body;
    const user = await User.find({ emailId: emailId });
    if (user.length <= 0)
      return res.status(404).send({ message: "email not found" });
    return res.status(200).send({
      message: "fetch data sucessfully",
      data: user,
    });
  } catch (error) {
    return res.status(400).send({
      message: "Something went Wrong " + error.message,
    });
  }
});
app.get("/feed", async (req, res) => {
  try {
    const user = await User.find({});
    return res.status(200).send({
      message: "fetch data sucessfully",
      data: user,
    });
  } catch (error) {
    return res.status(400).send({
      message: "Something went wrong " + error.message,
    });
  }
});
app.patch("/user/:id", async (req, res) => {
  const { id } = req.params;
  const data = req.body;
  const ALLOWED_UPDATE = ["skills", "about", "age", "photoUrl", "gender"];
  const isUpdateAllowed = Object.keys(data).every((k) =>
    ALLOWED_UPDATE.includes(k),
  );
  if (!isUpdateAllowed)
    return res.status(400).send({ message: "Update are not allowed" });
  try {
    const user = await User.findByIdAndUpdate({ _id: id }, data, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!user)
      return res
        .status(404)
        .send({ message: "Failed to update for userId::" + id });
    return res.status(200).send({
      message: "update sucessfully",
      data: user,
    });
  } catch (error) {
    return res.status(400).send({
      message: "Something went wrong " + error.message,
    });
  }
});
app.delete("/user/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).send({
        message: "No user found with given id::" + id,
      });
    }
    return res.status(200).send({
      message: "sucessfully deleted",
      data: user,
    });
  } catch (error) {
    return res.status(400).send({
      message: "Something went wrong " + error.message,
    });
  }
});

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
