const user = require('../models/user');
const asynchandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const register = asynchandler(async (req,res) => {
    const {name, email, password} = req.body;
    if(!name || !email || !password){
        res.status(400);
        throw new Error("please fill the fields")
    }
    // if user exists or not
    const userExist= await user.findOne({email:email})
    if(userExist){
        res.status(400);
        throw new Error("User already exists")
    }
    // Password hashing
    const salt = await bcrypt.genSalt(parseInt(process.env.SALT));
    console.log(salt);
    const hashedPassword = await bcrypt.hash(password, salt);
    console.log(hashedPassword);

    //save
    const userdet = await user.create({
        name:name,
        email:email,
        role: 'user',
        password:hashedPassword
    });
    // to display in postman
    if(userdet){
        res.status(200).json({
            _id : userdet.id,
            name : userdet.name,
            email : userdet.email,
            role : userdet.role,
            
        });
    }
});
const login = asynchandler(async (req,res) => {
    const {email, password}= req.body;
    const userExist = await user.findOne({email:email})
    if(userExist && (await bcrypt.compare(password,userExist.password))){
        res.status(200).json({
        _id : userExist.id,
        name : userExist.name,
        email : userExist.mail,
        password : userExist.password,
        token : generatetoken(userExist._id,userExist.role)
        })
    }
    else{
        res.status(400)
        throw new Error("Invalid user name and password")
    }
});
// generate token
const generatetoken = (id,role)=>{
    const token = jwt.sign({id,role},process.env.JWT_SECRET,{
        expiresIn : '30d'
    });
    console.log(token);
    return token;
}

module.exports = {register,login}
