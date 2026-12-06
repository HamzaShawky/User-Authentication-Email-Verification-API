// Imports
const nodemailer = require('nodemailer');
require('dotenv').config();


const transporter = nodemailer.createTransport({
    host: process.env.SMTPHOST,
    port: Number(process.env.SMTPPORT) ,
    auth: {
        user: process.env.SMTPUSERNAME,
        pass: process.env.SMTPPASSWORD
    }
});

// Exports
module.exports = transporter;
