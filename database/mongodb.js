import mongoose from "mongoose";

import {NODE_ENV ,MONGODB_URI} from "../config/env.js"

if(!MONGODB_URI){
    throw new Error("MONGODB_URI is not defined")
}

const connectToDatabase = async ()=>{
    try {
       await mongoose.connect(MONGODB_URI)

        console.log(`Connected to DB in ${NODE_ENV} mode`)
    } catch (err) {
        console.log("Error connecting to DB ",err)

        process.exit(1)
    }
}

export default connectToDatabase;