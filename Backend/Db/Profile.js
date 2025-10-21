const mongoose = require('mongoose')
const ProfileSchema = new mongoose.Schema({
    name: String,
    age: Number,
    phone:Number,
    role:String
});
module.exports = mongoose.model('Profile',ProfileSchema);