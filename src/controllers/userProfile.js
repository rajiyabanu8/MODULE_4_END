const user = require('../models/user');
const asynchandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// get users
const getuser=async(req,res)=>{
    try{
        const userdet = await user.find();
        res.status(200).json(userdet);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// update user details
const updateuser=async(req,res)=>{
    try{
        const userdet = await user.findByIdAndUpdate(req.params.id,req.body,{new:true});
        res.status(200).json(userdet);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// delete user details
const deleteuser=async(req,res)=>{
    try{   
        const userdet = await user.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "User deleted successfully", user: userdet });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports = { getuser, updateuser, deleteuser };