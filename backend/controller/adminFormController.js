const catchAsyncError = require('../middleware/catchAsyncError')
const ErrorHandler = require('../utils/errorHandler')
const Form = require('../models/Form')
const Field = require('../models/Fields')
const Option = require('../models/Option')
const FormResponse = require('../models/FormResponse')
const ResponseValue = require('../models/ResponseValue')

//Admin Controllers
//Admin create form - /api/forms/admin/form
exports.createForm = catchAsyncError(async(req,res,next)=>{
    const {form_name} = req.body

    const form = await Form.create({form_name})

    res.status(201).json({
        success:true,
        form
    })
})

//Admin add fields - /api/forms/admin/:formId/fields
exports.addFields = catchAsyncError(async (req, res, next) => {
  const { formId } = req.params;
  const { fields } = req.body;

  if (!Array.isArray(fields)) {
    return next(new ErrorHandler('Fields must be an array!', 400));
  }

  // ✅ Ensure form exists
  const form = await Form.findById(formId);
  if (!form) {
    return next(new ErrorHandler('Form not found', 404));
  }

  for (const field of fields) {
    const createdField = await Field.create({
      form_id: formId,
      label: field.label,
      type: field.type,
      required: field.required ?? false,
      placeholder: field.placeholder ?? '',
      sort_order: field.sort_order ?? 0
    });

    // ✅ Create options only when needed
    if (['dropdown', 'radio', 'checkbox'].includes(field.type)) {
      for (const opt of field.options || []) {
        await Option.create({
          field_name: createdField._id, // ✅ FIXED
          text: opt
        });
      }
    }
  }

  res.status(201).json({
    success: true,
    message: 'Fields added successfully'
  });
});


//Admin add fields - /api/forms/admin/:formId/response
exports.getFormResponse = catchAsyncError(async(req,res,next)=>{
    const {formId} = req.params;

    const responses = await FormResponse.find({form_id:formId})

    const result = [];

    for (const response of responses){
        const values = await ResponseValue.find({response_id:response._id}).populate('field_id','labels')

        result.push({
            response_id:response._id,
            submitted_at:response.createdAt,
            values:values.map(v=>({
                field:v.field_id.label,
                value:v.value
            }))
        })

    }
    res.status(200).json({
        success:true,
        result
    })
})


//Admin all forms - /api/forms/admin/forms
exports.getAllForm =catchAsyncError(async(req,res,next)=>{
    const forms = await Form.find().sort({createdAt:-1})

    res.status(200).json({
        success:true,
        forms
    })
})