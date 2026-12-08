
const mongoose = require('mongoose')

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    image: {
        type: String,        
        trim: true
    },
    new_price: {
        type: Number,
        required: true  
    },
    old_price: {
        type: Number,
        required: true 
    }
},{ timestamps: true })

const Product = mongoose.model("Product",ProductSchema) 

module.exports = {
    Product
}