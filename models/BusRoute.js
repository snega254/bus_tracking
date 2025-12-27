const mongoose = require('mongoose');

const StopSchema = new mongoose.Schema({
    SlNo: Number,
    BusStop: String,
    Depature: String,
    Arrival: String
});

const BusRouteSchema = new mongoose.Schema({
    RouteNo: Number,
    Stops: [StopSchema],
    currentLocation: {
        lat: { type: Number, default: 11.2740 },
        lng: { type: Number, default: 77.6070 },
        updatedAt: { type: Date, default: Date.now }
    },
    status: { type: String, default: 'Stopped' } // Active, Stopped, Delayed
});

module.exports = mongoose.model('BusRoute', BusRouteSchema);
