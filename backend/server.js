const app = require('./app');
const ConnectionDB = require('./config/db');

ConnectionDB();

app.listen(process.env.PORT,()=>{
    console.log(`Server running on port : ${process.env.PORT} in ${process.env.NODE_ENV}`)
})