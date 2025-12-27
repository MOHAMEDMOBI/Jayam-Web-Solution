const mongoose = require('mongoose');

const formSchema = new mongoose.Schema({
    form_name:{
        type:String,
        required:[true,'Please enter form name!']
    }
},{timestamps:true})

const Form = mongoose.model('Form',formSchema)

module.exports = Form