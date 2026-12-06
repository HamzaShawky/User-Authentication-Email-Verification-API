// Imports
const bcryptjs = require('bcryptjs');
const { userSchema, loginAndUpdateProfileSchema, verificationSchema} = require('../validation/auth.validation');
const jsend = require('jsend');
const transporter = require('../utils/emailService');
require('dotenv').config();

// Users
const users = [
    {
        id: 1,
        name: "sara ahmed",
        email: "sara@gmail.com",
        password: bcryptjs.hashSync("sara12345", 10),
        isVerified: false
    },

]


// Controller
async function register(request, response) {
    try {

        const { error, value } = userSchema.validate(request.body);
        if (error) {
          return response.status(400).jsend.error("bad request")
        }

        const user = users.find(user => user.email === value.email);
        if (user) {
           return response.status(409).jsend.error("conflict")
        }

        const hashedPassword = await bcryptjs.hash(value.password, 10);

        let id = users.length + 1;

        let newUser = {id: id, ...value, password: hashedPassword, isVerified: false}

        users.push(newUser);

        try {
            await transporter.sendMail({
                to: newUser.email,
                from: process.env.SMTPUSERNAME,
                subject: "verification emai",
                text: "Hello User"
            })
        } catch (error) {
            console.log(error.message)
        }

        let {password, ...withoutPassword} = newUser;
        response.status(201).jsend.success(withoutPassword)


    } catch (error) {
        response.status(500).jsend.error("Internal server error")
    }

}

async function login(request, response) {
    try {

        const {error, value} = loginAndUpdateProfileSchema.validate(request.body);
        if (error) {
            response.status(401).jsend.error("bad request")
        }

        const user = users.find(user => user.email === value.email);
        if (!user) {
            response.status(401).jsend.error("bad request")
        }

        let isMatch = bcryptjs.compare(value.password, user.password);
        if (!isMatch) {
            response.status(401).jsend.error("bad request")
        }

        response.status(200).jsend.success("welcome User")

    } catch (error) {
        response.status(500).jsend.error("Internal server error")
    }
}

async function getUserProfile(request, response) {
    try {

        let id = request.params.id;

        let user = users.find(user => user.id === +id);
        if(!user){
            response.status(404).jsend.error("not found")
        }

        let {password, ...withoutPassword} = user;
        response.status(200).jsend.success(withoutPassword)


    } catch (error) {
        response.status(500).jsend.error("Internal server error")
    }
}

async function updateUserProfile(request, response) {
    try {

        let id = request.params.id;

        let userIndex = users.findIndex(user => user.id === +id);
        if(userIndex === -1){
            response.status(404).jsend.error("not found")
        }

        const {error,value} = loginAndUpdateProfileSchema.validate(request.body);
        if (error) {
            response.status(400).jsend.error("bad request")
        }

        const user = users.find(user => user.email === value.email);
        if (user) {
            response.status(409).jsend.error("conflict")
        }

        users[userIndex].email = value.email;
        users[userIndex].name = value.name;


        let {password, ...withoutPassword} = users[userIndex];
        response.status(200).jsend.success(withoutPassword)

    } catch (error) {
        response.status(500).jsend.error("Internal server error")
    }
}

async function resendVerficationEmail(request, response) {
    try {

        const {error, value} = verificationSchema.validate(request.body);
        console.log(value)
        if(error){
            return response.status(400).jsend.error("bad request")
        }

        const user = users.findIndex(user => user.email === value.email);
        if(user === -1){
            return response.status(404).jsend.error("not found")
        }

        if(users[user].isVerified === true){
            return response.status(200).jsend.success("email already verified")
        }

        try {
            await transporter.sendMail({
                to: value.email,
                from: process.env.SMTPUSERNAME,
                subject: "verification email",
                text: "Verify your email here ->"
            })
        } catch (error) {
            console.log(error.message)
        }

        users[user].isVerified = true;


        response.status(200).jsend.success("email verified")

    } catch (error) {
        response.status(500).jsend.error("Internal server error")
    }
}




// Exports
module.exports = {
    register, login, getUserProfile, updateUserProfile, resendVerficationEmail
}