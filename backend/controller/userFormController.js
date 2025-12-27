const Form = require('../models/Form');
const Field = require('../models/Fields');
const Option = require('../models/Option');
const FormResponse = require('../models/FormResponse');
const ResponseValue = require('../models/ResponseValue');
const catchAsyncError = require('../middleware/catchAsyncError')
const ErrorHandler = require('../utils/errorHandler')
const mongoose = require('mongoose')

 // User controll

 // GET All Forms /api/forms
 exports.getAllForm= catchAsyncError(async(req,res,next)=>{
    const forms = await Form.find().sort({createdAt:-1});

    res.status(200).json({
        success:true,
        forms
    })
 })

  // GET All Forms /api/forms/:formId
exports.getFormDetail= catchAsyncError(async(req,res,next)=>{
    const {formId} = req.params;

    const form = await Form.findById(formId)

    if(!form){
        return next (new ErrorHandler('Form not found!',404))
    }

    const fields = await Field.find({ form_id: formId }).sort({ sort_order: 1 });
    const fieldIds = fields.map(f => f._id);
    const options = await Option.find({ field_id: { $in: fieldIds } });

    const fieldsWithOptions = fields.map(field => ({
            _id: field._id,
            label: field.label,
            type: field.type,
            required: field.required,
            placeholder: field.placeholder,
            options: options
                .filter(o => o.field_id.toString() === field._id.toString())
                .map(o => o.option_text)
        }));

        res.status(200).json({
            success:true,
            form_name: form.form_name,
            fields: fieldsWithOptions
        })
})

//submit form /api/forms/:formId/submit
exports.submitForm = catchAsyncError(async(req,res,next)=>{
    const {formId} = req.params
    const {user_id,values} = req.body;
    
    if (!mongoose.Types.ObjectId.isValid(formId)) {
        return next (new ErrorHandler('Invalid formId!',400))
    }

    if (!mongoose.Types.ObjectId.isValid(user_id)) {
         return next (new ErrorHandler('Invalid user_id!',400))
    }

    if (!Array.isArray(values) || values.length === 0) {
         return next (new ErrorHandler('Values are required!',400))
    }
    const response = await FormResponse.create({
        form_id:formId,
        user_id:user_id 
    })

    for(const val of values){
        await ResponseValue.create({
            response_id:response._id,
            field_id:val.field_id,
            value:val.value
        })
    }
    res.status(201).json({ 
        success:true,
        message: "Form submitted successfully" 
    });
})