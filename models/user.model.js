import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'User Name is required '],
        trim: true,
        minLength: 3,
        maxLength: 50

    },
    email: {
        type: String,
        required: [true, 'User Email is required '],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/ ,"Please enter a valid email address "]

    } ,
    password: {
        type: String,
        required: [true, 'Please enter a valid password'],
        minLength: 6 ,
    }
}, {timestamps: true})

const User = mongoose.model("User" ,userSchema)

export default User ;

