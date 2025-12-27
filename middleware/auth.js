const jwt = require('jsonwebtoken');

function authenticateDriver(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ success: false, error: 'No token provided' });
    }
    const token = authHeader.split(' ')[1]; // Bearer <token>
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret');
        req.driver = decoded; // attach driver info to request
        next();
    } catch (err) {
        return res.status(401).json({ success: false, error: 'Invalid token' });
    }
}

module.exports = authenticateDriver;
