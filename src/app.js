const express = require("express");
const {dbConnect} = require('./config/dbConfig')

const app = express();

const serverStart = async()=>{
    try{
        await dbConnect()
        app.listen(3000,()=>{
            console.log('server Started...')
        })
    }
    catch(err){
        console.log(err)
        process.exit(1)
    }
}
serverStart()