const express = require('express');
const { getAllForm, getFormDetail, submitForm } = require('../controller/userFormController');
const { isAuthenticatedUser } = require('../middleware/authenticate');

const router = express.Router();
router.route('/').get(isAuthenticatedUser,getAllForm)
router.route('/:formId').get(isAuthenticatedUser,getFormDetail)
router.route('/:formId/submit').post(isAuthenticatedUser,submitForm)
module.exports = router