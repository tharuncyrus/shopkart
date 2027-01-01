

import mongoose from "mongoose"

const Category_Enum = [
     "vegetables", "fruits" , "food-grains"
]
const Unit_Enum = [
    "500g", "1kg", "2kgs", "5kgs"
]

const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    desc:{
        type:String,
        required:true
    },
    price:{
        type:Number
    },
    category:{
        type:String,
        values:Category_Enum
    },
    unit:{
        type:String, 
        values:Unit_Enum
    }, 
    image:{
        type:String
    },
    isActive:{
        type:Boolean
    }
}, {timestamps:true})

export default mongoose.model("Product", productSchema);