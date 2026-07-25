const mongoose = require("mongoose")

const {Schema}  = mongoose


const connectionRequestSchema = new Schema({
    toUserId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true 
    },
    fromUserId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    status:{
        type:String,
        enum:{
            values:["ignored","interested","accepted","rejected"],
            message:`{VALUE} is of incorrect status type`
        }
    }

},{timestamps:true})

//indexing on mongodb
connectionRequestSchema.index({fromUserId:1 , toUserId:1})
const ConnectionRequest = mongoose.model("ConnectionRequest",connectionRequestSchema)

module.exports = {ConnectionRequest}