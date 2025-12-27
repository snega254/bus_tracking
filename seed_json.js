const fs = require('fs');
const mongoose = require('mongoose');
const BusRoute = require('./models/BusRoute');

const MONGO_URI = 'mongodb://127.0.0.1:27017/bus_tracking_system';

// Helper function to read a JSON file
const readJsonFile = (filePath) => {
    try {
        const data = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        console.warn(`Could not read ${filePath} or file does not exist. Skipping.`);
        return [];
    }
};

const seedData = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB Connected');

        // Read all 5 parts
        const part1 = readJsonFile('./bus_data_1.json');
        const part2 = readJsonFile('./bus_data_2.json');
        const part3 = readJsonFile('./bus_data_3.json');
        const part4 = readJsonFile('./bus_data_4.json');
        const part5 = readJsonFile('./bus_data_5.json');

        const allRoutes = [...part1, ...part2, ...part3, ...part4, ...part5];

        console.log(`Loaded ${allRoutes.length} route definitions from JSON files.`);

        // Clear existing data
        await BusRoute.deleteMany({});
        console.log('Cleared existing BusRoute data');

        // Insert new data
        const docs = await BusRoute.insertMany(allRoutes);
        console.log(`Inserted ${docs.length} documents.`);

        const count = await BusRoute.countDocuments();
        console.log(`Total documents in DB: ${count}`);
    } catch (err) {
        console.error('Error seeding data:', err);
    } finally {
        mongoose.connection.close();
    }
};

seedData();
