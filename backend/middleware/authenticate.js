const User = require('../models/User')
const catchAsyncError = require('../middleware/catchAsyncError')
const JWT = require('jsonwebtoken')
const ErrorHandler = require('../utils/errorHandler')

exports.isAuthenticatedUser = catchAsyncError(async(req,res,next)=>{
    let token;

    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        token = req.headers.authorization.split(' ')[1]
    }

    if(!token){
        return next (new ErrorHandler(`Login first to handle this resource`,401))
    }

    const decoded = JWT.verify(token,process.env.JWT_SECRET_TOKEN)
    req.user = await User.findById(decoded.id)
    
    if (!req.user) {
        return next(
            new ErrorHandler('User not found. Please login again.', 401)
        );
    }

    next()
})

exports.isAuthorizedUser = (...roles)=>{
    return (req,res,next )=>{
        if(!roles.includes(req.user.role)){
            return next (new ErrorHandler(`Role ${req.user.role} is not allowed!`,401))
        }
        next();
    }
}