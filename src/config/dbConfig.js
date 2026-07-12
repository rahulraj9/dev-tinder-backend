const mongoose = require("mongoose");

const dbConnect = async () => {
  try{
    await mongoose.connect("mongodb://localhost:27017/dev-tinder");
    console.log('database connected sucessfully...')
  }
  catch(error){
    console.log('database connection failed...',error.message)
    throw new Error(error.message)
  }
};

module.exports = {dbConnect}