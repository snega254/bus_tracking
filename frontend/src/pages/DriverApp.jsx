import React, { useState, useEffect } from 'react';
import { Bus, MapPin, Navigation, LogOut, User, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CONFIG from '../config';

const DriverApp = () => {
    const [isTracking, setIsTracking] = useState(false);
    const [routes, setRoutes] = useState([]);
    const [selectedRouteId, setSelectedRouteId] = useState('');
    const [gps, setGps] = useState({ lat: 13.0827, lon: 80.2707 });
    const navigate = useNavigate();

    // Fetch Routes
    useEffect(() => {
        fetch(`${CONFIG.API_BASE_URL}/api/routes`)
            .then(res => res.json())
            .then(data => {
                setRoutes(data);
                if (data.length > 0) setSelectedRouteId(data[0]._id);
            })
            .catch(err => console.error('Error fetching routes:', err));
    }, []);

    // Mock GPS updates
    useEffect(() => {
        let interval;
        if (isTracking) {
            interval = setInterval(() => {
                setGps(prev => ({
                    lat: prev.lat + (Math.random() - 0.5) * 0.0001,
                    lon: prev.lon + (Math.random() - 0.5) * 0.0001
                }));
            }, 3000);
        }
        return () => clearInterval(interval);
    }, [isTracking]);

    const handleLogout = () => {
        navigate('/');
    };

    // Find details of selected route
    const currentRoute = routes.find(r => r._id === selectedRouteId);

    // Mock derived data for consistency with Admin Panel
    const mockBusNumber = currentRoute ? `Bus-${currentRoute.RouteNo}` : '--';
    const mockDriverName = currentRoute ? `Driver ${currentRoute.RouteNo}` : '--';
    const mockPlateNumber = currentRoute ? `TN 39 ${1000 + currentRoute.RouteNo}` : '--';

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Header */}
                <div className="bg-primary p-6 text-white text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-3 backdrop-blur-sm">
                        <Bus size={24} />
                    </div>
                    <h1 className="text-xl font-bold">Campus Bus Tracker</h1>
                    <p className="text-blue-200 text-sm">Driver Portal</p>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Bus Selection - Enhanced */}
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Select Assigned Bus</label>
                        <select
                            value={selectedRouteId}
                            onChange={(e) => setSelectedRouteId(e.target.value)}
                            disabled={isTracking}
                            className={`w-full p-4 rounded-xl border-2 font-bold text-lg focus:outline-none transition-colors ${isTracking ? 'bg-gray-50 border-gray-100 text-gray-500' : 'bg-white border-blue-100 text-gray-800 focus:border-blue-500'}`}
                        >
                            {routes.map(r => (
                                <option key={r._id} value={r._id}>
                                    Bus-{r.RouteNo} (Route {r.RouteNo})
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Driver/Vehicle Info Card */}
                    {currentRoute && (
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 space-y-3">
                            <div className="flex items-center justify-between">
                                <div className="text-xs font-bold text-blue-400 uppercase">Driver Name</div>
                                <div className="text-xs font-bold text-blue-400 uppercase">Vehicle No</div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 font-bold text-gray-700">
                                    <User size={16} className="text-blue-500" />
                                    {mockDriverName}
                                </div>
                                <div className="flex items-center gap-2 font-mono text-sm text-gray-600">
                                    <CreditCard size={16} className="text-blue-500" />
                                    {mockPlateNumber}
                                </div>
                            </div>
                            <div className="h-px bg-blue-100 w-full"></div>
                            <div className="flex items-center gap-2 text-gray-700 font-medium">
                                <Navigation size={18} className="text-blue-500" />
                                <span>Route {currentRoute.RouteNo}</span>
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="space-y-3 pt-2">
                        {!isTracking ? (
                            <button
                                onClick={() => setIsTracking(true)}
                                className="w-full py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-green-200 transition-all active:scale-95"
                            >
                                START TRIP
                            </button>
                        ) : (
                            <div className="space-y-3 animate-fade-in">
                                <button
                                    onClick={() => setIsTracking(false)}
                                    className="w-full py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-red-200 transition-all active:scale-95"
                                >
                                    STOP TRIP
                                </button>
                                <div className="text-center text-xs text-green-600 font-medium animate-pulse">
                                    • Tracking Active - Broadcasting Location
                                </div>
                            </div>
                        )}
                    </div>

                    {/* GPS Status */}
                    <div className="border-t border-gray-100 pt-6">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-xs font-bold text-gray-400 uppercase">GPS Location</span>
                            <span className={`inline-flex w-2 h-2 rounded-full ${isTracking ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                        </div>
                        <div className="bg-gray-900 text-green-400 font-mono text-xs p-3 rounded-lg flex items-center gap-3">
                            <MapPin size={14} />
                            <span>Lat: {gps.lat.toFixed(4)}, Lon: {gps.lon.toFixed(4)}</span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 p-4 text-center border-t border-gray-100">
                    <button
                        onClick={handleLogout}
                        className="text-gray-400 hover:text-gray-600 text-sm font-medium flex items-center justify-center gap-2 w-full"
                    >
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DriverApp;
