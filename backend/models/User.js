const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true },
passwordHash: { type: String, required: true },
contactVisible: { type: Boolean, default: false },
discord: { type: String },
bio: { type: String }
}, { timestamps: true });


module.exports = mongoose.model('User', userSchema);