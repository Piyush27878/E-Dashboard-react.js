const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name:String,
    phone:Number,
    pass:String
});
module.exports = mongoose.model("Users",userSchema);