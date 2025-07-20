const userModel = require('../models/user.models');
const bcrypt =require('bcrypt');
const jwt = require('jsonwebtoken');
const blacklistTokenModel = require('../models/blacklistToken.model');
const captainModel = require('../models/captain.model');



module.exports.authUser =async (req, res, next) =>{
      // Verify the token
    const token = req.cookies.token || req.headers.authorization?.split(' ')[ 1 ];
     // If the token is invalid, return unauthorized
    if(!token){
        return res.status(401).json({message: 'Unauthorized' }); 
    }
     // If the token is blacklisted, return unauthorized
    const isBlacklisted = await userModel.findOne({token:token});
    if(isBlacklisted){
        return res.status(401).json({ message:'Unauthorized'});
    }
  
    // If the token is valid, find the user and attach it to the request object 
    // If the token is valid, decode it and find the user
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded._id)

        req.user = user;

        return next();
    }
    catch (err) {
        return res.status(401).json({message: 'Unauthorized'});
    }
}


module.exports.authCaptain = async (req, res, next) => {
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
    
    if(!token){
        return res.status(401).json({ message: 'Unauthorized'});
    }
    const isBlacklisted = await blacklistTokenModel.findOne({token: token});
    
    if(isBlacklisted){
        return res.status(401).json({message: 'Unauthorized'});
    }

    // try{
    //     const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //     const captain = await captainModel.findById(decoded._id)
    //     req.captain = captain;
    //     return next();
     try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const captain = await captainModel.findById(decoded._id)

        req.captain = captain;

        return next();
        
        
        
    }
    catch(err){
        console.log(err);
        res.status(401).json({message: 'Unauthorized'});
    }
}