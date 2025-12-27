const express = require('express');
const { createForm, addFields, getFormResponse, getAllForm } = require('../controller/adminFormController');
const { isAuthenticatedUser, isAuthorizedUser } = require('../middleware/authenticate');

const router = express.Router();

router.route('/admin/forms').post(isAuthenticatedUser,isAuthorizedUser('admin'),createForm)

router.route('/admin/forms').get(isAuthenticatedUser,isAuthorizedUser('admin'),getAllForm)

router.route('/admin/:formId/fields').post(isAuthenticatedUser,isAuthorizedUser('admin'),addFields)
router.route('/admin/:formId/response').get(isAuthenticatedUser,isAuthorizedUser('admin'),getFormResponse)
module.exports = router