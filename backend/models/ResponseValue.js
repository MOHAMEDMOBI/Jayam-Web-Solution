const mongoose = require('mongoose');

const responseValueSchema = new mongoose.Schema({
    response_id:{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "FormResponse" 
    },
  field_id:{ 
    type: mongoose.Schema.Types.ObjectId,
     ref: "Field"
     },
  value: mongoose.Schema.Types.Mixed
},{timestamps:true})

const ResponseValue = mongoose.model('ResponseValue',responseValueSchema);

module.exports = ResponseValue