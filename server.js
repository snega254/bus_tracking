const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const BusRoute = require('./models/BusRoute');
const Student = require('./models/Student');
const Driver = require('./models/Driver');
const driverRoutes = require('./routes/driver');

const app = express();
const PORT = 5001;
const HOST = '10.218.190.27';

app.use(cors());
app.use(express.json());
app.use('/api/drivers', driverRoutes);
// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/bus_tracking_system')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error(err));

// API Endpoints

// Get all unique Route Numbers and their details
app.get('/api/routes', async (req, res) => {
    try {
        const routes = await BusRoute.find({}, 'RouteNo Stops _id');
        res.json(routes.sort((a, b) => a.RouteNo - b.RouteNo));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get specific route by RouteNo
app.get('/api/routes/number/:routeNo', async (req, res) => {
    try {
        const route = await BusRoute.findOne({ RouteNo: parseInt(req.params.routeNo) });
        if (!route) return res.status(404).json({ message: 'Route not found' });
        res.json(route);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get specific route details with stops
app.get('/api/routes/:id', async (req, res) => {
    try {
        const route = await BusRoute.findById(req.params.id);
        if (!route) return res.status(404).json({ message: 'Route not found' });
        res.json(route);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- Admin/Dashboard API ---

// Get all students
app.get('/api/students', async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get student count
app.get('/api/students/count', async (req, res) => {
    try {
        const count = await Student.countDocuments();
        res.json({ count });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update Bus Location (from Driver App)
app.post('/api/routes/number/:routeNo/location', async (req, res) => {
    try {
        const { routeNo } = req.params;
        const { lat, lng, status } = req.body;

        const route = await BusRoute.findOneAndUpdate(
            { RouteNo: routeNo },
            {
                currentLocation: { lat, lng, updatedAt: new Date() },
                status: status || 'Active'
            },
            { new: true, upsert: false }
        );

        if (!route) return res.status(404).json({ error: 'Route not found' });
        res.json({ success: true, route });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- Student Authentication ---

app.post('/api/students/signup', async (req, res) => {
    try {
        const studentData = req.body;
        // Basic check for existing student
        const existing = await Student.findOne({
            $or: [{ email: studentData.email }, { rollNo: studentData.rollNo }]
        });

        if (existing) {
            return res.status(400).json({ success: false, error: 'Student already exists' });
        }

        const student = new Student(studentData);
        await student.save();
        res.json({ success: true, student });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.post('/api/students/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const student = await Student.findOne({ email, password }); // Note: Passwords should be hashed in production

        if (!student) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        res.json({ success: true, student });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.post('/api/students/forgot-password', async (req, res) => {
    try {
        const { email } = req.body;
        const student = await Student.findOne({ email });
        if (!student) {
            return res.status(404).json({ error: 'No account found with this email' });
        }
        res.json({ success: true, message: 'Password reset link sent to your email' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
});

server.on('error', (err) => {
    console.error('Server error:', err);
});
