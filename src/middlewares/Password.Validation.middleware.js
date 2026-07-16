const validate = require("validator")

const PasswordValidation = (req,res,next) =>{
    try{
        const {password} = req.body
        console.log("password",password)
        if(validate.isStrongPassword(password)) next()
        else throw new Error("Password must be strong")
    }catch (error) {
    return res
      .status(400)
      .send({ message: "Something went Wrong " + error.message });
  }
}


module.exports = {PasswordValidation}