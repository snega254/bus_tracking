const mongoose = require('mongoose');
const BusRoute = require('./models/BusRoute');

const MONGO_URI = 'mongodb://127.0.0.1:27017/bus_tracking_system';

const addMissingRoutes = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB Connected');

        const missingRoutes = [13, 44];

        for (const routeNo of missingRoutes) {
            const existing = await BusRoute.findOne({ RouteNo: routeNo });
            if (!existing) {
                console.log(`Adding missing Route ${routeNo}...`);
                await BusRoute.create({
                    RouteNo: routeNo,
                    BusStartingPoint: 'Campus',
                    BusEndingPoint: 'City Center', // Placeholder
                    Stops: [
                        { Name: 'Campus', Time: '08:00 AM' },
                        { Name: 'City Center', Time: '09:00 AM' }
                    ],
                    status: 'Active'
                });
                console.log(`Route ${routeNo} added.`);
            } else {
                console.log(`Route ${routeNo} already exists.`);
            }
        }

        const count = await BusRoute.countDocuments();
        console.log(`Total routes in DB: ${count}`);

    } catch (err) {
        console.error('Error:', err);
    } finally {
        mongoose.connection.close();
    }
};

addMissingRoutes();
