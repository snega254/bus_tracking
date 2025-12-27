const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');
const jwt = require('jsonwebtoken');

// Helper to generate 6‑digit OTP
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// POST /api/drivers/request-otp
router.post('/request-otp', async (req, res) => {
    const { busNo, phone } = req.body;
    if (!busNo || !phone) {
        return res.status(400).json({ success: false, error: 'busNo and phone are required' });
    }
    try {
        let driver = await Driver.findOne({ busNo, phone });
        if (!driver) {
            // create driver record if it does not exist (admin can also pre‑create)
            driver = new Driver({ busNo, phone });
        }
        const otp = generateOTP();
        driver.otp = otp;
        driver.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
        await driver.save();
        console.log(`Generated OTP for driver ${busNo}: ${otp}`); // mock SMS
        return res.json({ success: true, message: 'OTP sent' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, error: err.message });
    }
});

// POST /api/drivers/verify-otp
router.post('/verify-otp', async (req, res) => {
    const { busNo, phone, otp } = req.body;
    if (!busNo || !phone || !otp) {
        return res.status(400).json({ success: false, error: 'busNo, phone and otp are required' });
    }
    try {
        const driver = await Driver.findOne({ busNo, phone, otp });
        if (!driver) {
            return res.status(401).json({ success: false, error: 'Invalid OTP' });
        }
        if (driver.otpExpiresAt < new Date()) {
            return res.status(401).json({ success: false, error: 'OTP expired' });
        }
        // clear OTP fields
        driver.otp = undefined;
        driver.otpExpiresAt = undefined;
        await driver.save();
        const token = jwt.sign({ driverId: driver._id, busNo: driver.busNo }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
        return res.json({ success: true, token, driver: { busNo: driver.busNo, phone: driver.phone } });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
