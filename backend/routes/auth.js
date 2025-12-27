const express = require('express');
const { createUser, loginUser, logoutUser, forgotPassword, resetPassword } = require('../controller/authController');

const router = express.Router();

router.route('/register').post(createUser)
router.route('/login').post(loginUser)
router.route('/logout').get(logoutUser)
router.route('/forgot/password').post(forgotPassword)
router.route('/password/reset/:token').put(resetPassword)
module.exports = router