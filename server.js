// Imports
const express = require('express');
require('dotenv').config();


// Create Server
const server = express();

// Reserved PORT
const PORT = process.env.PORT ?? 3000;

// Middleware
server.use(express.json());
server.use(require('jsend').middleware);

// Routes
server.use("/api/auth",require('./routes/auth.route'))

// Run Server
server.listen(PORT,function(error){
    if(error){
        console.log(error.message);
        return;
    }
    console.log(`Server running @ localhost:${PORT}`);
})