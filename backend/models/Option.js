const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema({
    field_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Field"
    },
    text:{
        type:String
    }
},{timestamps:true})

const Option = mongoose.model('Option',optionSchema);

module.exports = Option