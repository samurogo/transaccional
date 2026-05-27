const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

// Enlaza las URLs que llamará tu HttpClient de Flutter
router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;