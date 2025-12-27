const express = require('express');
const dotenv = require('dotenv');
const path = require('path')
const cors = require('cors')
const cookieParser = require('cookie-parser');
const errorHandler = require('./middleware/error')
const authRoute = require('./routes/auth')
const adminRoute = require('./routes/adminform')
const userRoute = require('./routes/userForm')

dotenv.config({path:path.join(__dirname,'config/config.env')})
const app = express();

app.use(express.json())
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))
app.use(cookieParser())

//import routes middleware
app.use('/api/user',authRoute)
app.use('/api/forms',adminRoute)
app.use('/api/forms',userRoute)

app.use(errorHandler)

module.exports = app