
const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique:true
    },
    password: {
        type: String,        
        trim: true
    },
    cartData: {
        type: Object        
    },
    date: {
        type: Date,
        default: Date.now 
    }
},{ timestamps: true })

const User = mongoose.model("User",UserSchema) 

module.exports = {
    User
}