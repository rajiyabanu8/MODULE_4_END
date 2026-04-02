const jwt = require('jsonwebtoken');
require('dotenv').config();
const user = require('../models/user');
const protect = async (req, res, next) => {
    const token = req.header('Authorization')?.split(' ')[1];
    if (!token) {
        res.status(401);
        throw new Error("Authentication failed, no token provided");
    }
    jwt.verify(token, process.env.JWT_SECRET, async (err, user) => {
        if (err) {
            res.status(401);
            throw new Error("Authentication failed, invalid token");
        } 
    if(user.role !== 'admin' && user.role !== 'user') {
        res.status(403);
        throw new Error("Access denied, insufficient permissions");
    }
        req.user = user;
        // console.log(req.user);
        next();
    });
        
   


}
module.exports = { protect };
