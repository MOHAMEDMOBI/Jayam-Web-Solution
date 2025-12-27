const mongoose = require('mongoose');

const formResponseSchema = new mongoose.Schema({
    form_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Form",
        required:true
    },
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    submitted_at: {
        type: Date, 
        default: Date.now 
    }
},{timestamps:true})

const FormResponse = mongoose.model('FormResponse',formResponseSchema)

module.exports = FormResponse