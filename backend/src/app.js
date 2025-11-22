const express = require('express')
const dotenv = require('dotenv').config();

const app = express();

app.get("/", (req,res,next) => {
    res.json({message:""})
})

module.exports = app