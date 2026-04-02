const mongoose = require("mongoose");

const userschema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"]
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true
    },
    password:{
        type:String,min:8,
        required:[true,"Password is required"]
    },
     role: {
        type: String,
        enum: ['admin', 'user', 'guest'],
        default: 'user'
    }
},
    {
    timestamps:true
}
)
module.exports=mongoose.model("Users",userschema)