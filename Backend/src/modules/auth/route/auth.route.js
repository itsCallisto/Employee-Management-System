const express = require('express');
const {
    registerEmployee,
    login,
    createAdmin,
} = require('../controller/auth.controller');
const authMiddleware = require("../../../middleware/auth.middleware")
const requireAdmin = require('../../../middleware/admin.middleware');
const router = express.Router();

router.post('/register', register);

router.post('/login', login);
router.post('/admin', authMiddleware, requireAdmin, createAdmin);
module.exports = router;