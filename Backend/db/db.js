const mongoose = require('mongoose');//Importing mongoose

//connecting to mongoDB
function connectToDb() {
    mongoose.connect(process.env.DB_CONNECT,)
        .then(() => {
            console.log('Connected to DB');
    }).catch((err) =>  console.log(err));
    }



    module.exports = connectToDb;