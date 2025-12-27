const mongoose = require('mongoose');
const validator = require ('validator')
const bcrypt = require('bcryptjs')
const JWT = require('jsonwebtoken')
const crypto = require('crypto')

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,'Please enter the name!']
    },
    email:{
        type:String,
        required:[true,'Please enter the email!'],
        unique:true,
        validate:{
            validator:validator.isEmail,
            message:'Please enter a valid email!'
        }
    },
    password:{
        type:String,
        required:[true,'Please enter the password!'],
        minLength:[6,'Password must be 6 character!'],
        select:false
    },
    role:{
        type:String,
        default:'user'
    },
    resetPasswordToken:String,
    resetPasswordExpire:Date
},{timestamps:true})

userSchema.pre('save', async function (next) {
    if(!this.isModified('password')){
        return next();
    }
    this.password = await bcrypt.hash(this.password,10)
    next()
})

userSchema.methods.getJwtToken = function(){
    return JWT.sign({id: this._id},process.env.JWT_SECRET_TOKEN,{
        expiresIn:process.env.JWT_TOKEN_EXPIRE
    })
}

userSchema.methods.isPasswordValid = async function(enteredPassword){
    return bcrypt.compare(enteredPassword,this.password)
}

userSchema.methods.getResetToken= function(){
    //Generate token
    const token = crypto.randomBytes(20).toString('hex');

    //Generate hash and set resetTokenPassword
    this.resetPasswordToken = crypto.createHash('sha256').update(token).digest('hex')

    //set token expires time
    this.resetPasswordExpire = Date.now()+ 15 * 60 * 1000

    return token;
}

let User = mongoose.model('User',userSchema)

module.exports = User;