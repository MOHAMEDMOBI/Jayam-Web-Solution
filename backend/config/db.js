const mongoose = require('mongoose');

const ConnectionDB = ()=>{
    mongoose.connect(process.env.MONGODB_URI)
    .then((con)=>{
        console.log(`Mongodb connection to host : ${con.connection.host}`)
    })
    .catch((err)=>{
        console.log(`Mongodb connection failed!`,err)
    })
}

module.exports = ConnectionDB