const mongoose = require('mongoose');

const fieldSchema = new mongoose.Schema({
    form_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Form"
    },
    label:{
        type:String
    },
    type:{
        type:String,
        enum:[
            "text", 
            "textarea", 
            "number", 
            "date", 
            "dropdown", 
            "checkbox", 
            "radio"
        ]
    },
    required:{
        type:Boolean
    },
    placeholder:{
        type:String
    },
    sort_order:{
        type:Number
    }
},{timestamps:true})

const Fields = mongoose.model('Field',fieldSchema)

module.exports = Fields