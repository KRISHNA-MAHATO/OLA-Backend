const mongoose = require('mongoose');//Importing mongoose
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


//Defining a userschema
const userSchema = new mongoose.Schema({
fullname:{
    firstname:{
        type:String,
        required:true,
        minlength:[3, 'first name must be at least 3 characters long '],
    },
    lastname:{
        type:String,
        minlength:[3, 'last name must be at least 3 characters long '],
    }
},

email:{
    type:String,
    required:true,
    unique:true,
    minlength:[5,'email must be at least 5 characters long '],
},

password:{
    type:String,
    required:true,
    select:false,
  
},
socketId:{
    type:String,
},



})
//Adding Methods to the Schema
// This method generates a JWT token for a user.
userSchema.methods.generateAuthToken = function() {
    const token = jwt.sign({ _id: this._id},process.env.JWT_SECRET,{ expiresIn: '24h' });
    return token;
}

//This method Compares a plain-text password with the hashed password stored in the database.
userSchema.methods.comparePassword = async function (password){
    return await bcrypt.compare(password, this.password);
}

//This method Hashes a plain-text password before storing it in the database.
userSchema.statics.hashPassword = async function (password){
    return await bcrypt.hash(password, 10);
}

const userModel = mongoose.model('user',userSchema);//creating a model

module.exports = userModel;//Exports the userModel so it can be used in other files of the application.