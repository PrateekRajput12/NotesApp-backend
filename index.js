require('dotenv').config()

const config = require("./config.json")
const mongoose = require('mongoose')

// console.log(config/);
mongoose?.connect(config?.connectionString)

console.log('done');

const express = require("express")
const cors = require('cors')
const app = express()

app.use(express.json())


app.use(cors({
    origin: "*"
}))

app.get("/", (req, res) => {
    res.json({ data: "hello" })
})

app.listen(8000)

module.exports = app