const catchAsyncError = require('../middleware/catchAsyncError')
const ErrorHandler = require('../utils/errorHandler')
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');
const crypto = require('crypto')
//create user - api/form/register
exports.createUser = catchAsyncError(async(req,res,next)=>{
    const {name,email,password,role} = req.body;

    const user = await User.create({
        name,
        email,
        password,
        role
    })

     const token = user.getJwtToken();

     res.status(201).json({
        success:true,
        message:'Register successfully!',
        token,
        user
    })
    
})

//login user - api/form/login
exports.loginUser = catchAsyncError(async(req,res,next)=>{
    const {email,password} =req.body;

    if(!email || !password){
        return next (new ErrorHandler('Please enter email and password!',400))
    }

    const user = await User.findOne({email}).select('+password')

    if(!user){
         return next (new ErrorHandler('Invalid credential!',400))
    }

    if(!await user.isPasswordValid(password)){
        return next (new ErrorHandler('Invalid credential!',400))
    }

    const token = user.getJwtToken();

    res.status(200).json({
        success:true,
        message:'Login successfully!',
        token,
        user
    })

})

//logout user - api/form/logout
exports.logoutUser = async(req,res,next)=>{
    res.cookie('token',null,{
        expires:new Date(Date.now()),
        httpOnly:true
    })
    res.status(200).json({
        success:true,
        message:'Loggedout!'
    })
}

//forgot password - api/form/forgot/password
exports.forgotPassword = catchAsyncError(async(req,res,next)=>{
    const user = await User.findOne({email:req.body.email})

    if(!user){
        return next (new ErrorHandler('User not found!',404))
    }

    const resetToken = user.getResetToken();
    await user.save({validateBeforeSave:false})

    const resetUrl = `${req.protocol}://${req.get('host')}/api/user/password/reset/${resetToken}`

    const message = `Your password url is as follow \n\n
    ${resetUrl} \n\n\ if you not request this email,then ignore it`

    try{
    sendEmail({
        email:user.email,
        subject:'JayamWebSolution Password Recovery',
        message
    })

    res.status(200).json({
        success:true,
        message:`Email sent to ${user.email}`
    })
}
catch(error){
    user.resetPasswordToken = undefined
    user.resetPasswordExpire=undefined
    await user.save({validateBeforeSave:false})
    return next (new ErrorHandler(error.message),500)
}
})

//reset password - api/form/reset/password/:token
exports.resetPassword = catchAsyncError(async(req,res,next)=>{
    const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex')
    
    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpire:{
            $gt: Date.now()
        }
    })

    if(!user){
        return next(new ErrorHandler('Password token is invalid or expired!', 400));
    }

    if(req.body.password !== req.body.confirmPassword){
       return next(new ErrorHandler('Password does not match!', 400));
    }

    user.password = req.body.password
    user.resetPasswordToken = undefined
    user.resetPasswordExpire = undefined
    await user.save({validateBeforeSave:false})
    sendToken(user,200,res)
})

