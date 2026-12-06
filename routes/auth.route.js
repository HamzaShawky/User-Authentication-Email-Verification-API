// Imports
const express = require('express');
const userController = require('../controllers/auth.controller');

// router
const router = express.Router();

// routes
router.post("/register",userController.register);
router.post("/login",userController.login);
router.get("/profile/:id",userController.getUserProfile);
router.put("/profile/:id",userController.updateUserProfile);
router.post("/resndVerification",userController.resendVerficationEmail);


// Exports
module.exports = router;