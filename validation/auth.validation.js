// Imports
const Joi = require('joi');


// Schema
const userSchema = Joi.object({
    name: Joi.string().trim().min(3).required(),
    email: Joi.string().trim().email().required(),
    password: Joi.string().min(8).required(),
    isVerified: Joi.bool().default(false)
})

const loginAndUpdateProfileSchema = Joi.object({
    name: Joi.string().alphanum().trim().min(3),
    email: Joi.string().trim().email().required()
})

const verificationSchema = Joi.object({
    email: Joi.string().trim().email().required()
})


// Exports
module.exports = {
    userSchema,loginAndUpdateProfileSchema, verificationSchema
} ;