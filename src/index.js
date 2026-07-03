require('dotenv').config()
const express = require('express')
const {urlencoded} = require('express')

const PORT = process.env.PORT || process.env.PORT2
const {errorhandler} = require('./middlewares/errMid')
const connectDB = require('./config/db')

connectDB()
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use('/api/goals', require('./routes/goalRoutes'))
app.use(errorhandler)
app.listen(PORT, () => console.log(`Server start at ${PORT}`))