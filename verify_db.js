const mongoose = require('mongoose');
const BusRoute = require('./models/BusRoute');

const MONGO_URI = 'mongodb://127.0.0.1:27017/bus_tracking_system';

const verify = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to DB');

        const count = await BusRoute.countDocuments();
        console.log(`Count: ${count}`);

        if (count > 0) {
            const route = await BusRoute.findOne();
            console.log('Sample Document:');
            console.log(JSON.stringify(route, null, 2));
        } else {
            console.log('No documents found.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        mongoose.connection.close();
    }
};

verify();
