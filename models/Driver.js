const mongoose = require('mongoose');

const DriverSchema = new mongoose.Schema({
    busNo: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    otp: { type: String },
    otpExpiresAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Driver', DriverSchema);
