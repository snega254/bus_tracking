import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bus, MapPin, AlertCircle, X, Clock, Navigation, User, LogOut } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import CONFIG from '../config';

// Custom Markers
const busIcon = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448339.png',
    iconSize: [38, 38],
    iconAnchor: [19, 38],
    popupAnchor: [0, -38]
});

const stopIcon = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [25, 25],
    iconAnchor: [12, 25],
    popupAnchor: [0, -25]
});

const StudentTracker = () => {
    const [showAlert, setShowAlert] = useState(true);
    const [student, setStudent] = useState(null);
    const [routes, setRoutes] = useState([]);
    const [selectedRouteId, setSelectedRouteId] = useState('');
    const [selectedRouteData, setSelectedRouteData] = useState(null);
    const [selectedStop, setSelectedStop] = useState('');
    const [busLocation, setBusLocation] = useState({ lat: 11.2740, lng: 77.6070 });
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('map'); // 'map' or 'timeline'
    const navigate = useNavigate();

    // Load Student Info
    useEffect(() => {
        const stored = localStorage.getItem('studentUser');
        if (stored) {
            const studentData = JSON.parse(stored);
            setStudent(studentData);
            fetchRouteDetails(studentData.busRoute);
        } else {
            navigate('/student/login');
        }
    }, []);

    const fetchRouteDetails = (routeNo) => {
        fetch(`${CONFIG.API_BASE_URL}/api/routes/number/${routeNo}`)
            .then(res => res.json())
            .then(data => {
                setSelectedRouteData(data);
                if (data.Stops && data.Stops.length > 0) {
                    const studentStop = data.Stops.find(s => s.BusStop.toLowerCase().includes(student?.stopName?.toLowerCase() || ''));
                    setSelectedStop(studentStop ? studentStop.BusStop : data.Stops[0].BusStop);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching route details:', err);
                setLoading(false);
            });
    };

    const handleLogout = () => {
        localStorage.removeItem('studentUser');
        navigate('/');
    };

    // Calculate ETA (Mock Logic)
    const getETA = () => {
        if (!selectedRouteData || !selectedStop) return { text: '--', sub: '' };
        const stopsAway = Math.floor(Math.random() * 5) + 1;
        const minutes = stopsAway * 5 + 2;
        return { text: Math.max(2, minutes), sub: 'min' };
    };

    const eta = getETA();

    // Derived Mock Data
    const mockBusName = selectedRouteData ? `Bus-${selectedRouteData.RouteNo}` : '--';
    const mockDriverName = selectedRouteData ? `Driver ${selectedRouteData.RouteNo}` : '--';

    // Generate Mock Coords for Stops
    const startLat = 11.2740;
    const startLng = 77.6070;

    const stopMarkers = selectedRouteData?.Stops?.map((stop, index) => ({
        ...stop,
        lat: startLat + (Math.sin(index) * 0.01),
        lng: startLng + (index * 0.01)
    })) || [];

    // Fetch live bus location
    useEffect(() => {
        if (selectedRouteData) {
            const fetchLocation = () => {
                fetch(`${CONFIG.API_BASE_URL}/api/routes/number/${selectedRouteData.RouteNo}`)
                    .then(res => res.json())
                    .then(data => {
                        if (data.currentLocation) {
                            setBusLocation({
                                lat: data.currentLocation.lat,
                                lng: data.currentLocation.lng
                            });
                        }
                    })
                    .catch(err => console.error('Error fetching live location:', err));
            };

            const timer = setInterval(fetchLocation, 5000); // Poll every 5 seconds
            fetchLocation(); // Initial fetch

            return () => clearInterval(timer);
        }
    }, [selectedRouteData]);

    // Recenter map helper
    const ChangeView = ({ center }) => {
        const map = useMap();
        map.setView(center, 13);
        return null;
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20 font-sans">
            {/* Header */}
            <div className="bg-primary text-white p-4 shadow-md sticky top-0 z-[1000]">
                <div className="container mx-auto max-w-md">
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-xl font-bold flex items-center gap-2">
                            <span>🚍</span> Live Tracker
                        </h1>
                        <button onClick={handleLogout} className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition">
                            <LogOut size={16} />
                        </button>
                    </div>

                    {/* View Toggle */}
                    <div className="bg-blue-800/50 p-1 rounded-lg flex relative">
                        <button
                            onClick={() => setViewMode('map')}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-all duration-200 text-sm font-bold ${viewMode === 'map' ? 'bg-white text-blue-700 shadow-sm' : 'text-blue-100 hover:bg-white/10'}`}
                        >
                            <MapPin size={16} /> Live Map
                        </button>
                        <button
                            onClick={() => setViewMode('timeline')}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-all duration-200 text-sm font-bold ${viewMode === 'timeline' ? 'bg-white text-blue-700 shadow-sm' : 'text-blue-100 hover:bg-white/10'}`}
                        >
                            <Clock size={16} /> Timeline
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto max-w-md p-4 space-y-4">
                {/* Alert Banner */}
                {showAlert && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex gap-3 relative animate-fade-in shadow-sm">
                        <AlertCircle className="text-yellow-600 flex-shrink-0" size={20} />
                        <div className="text-sm text-yellow-800 pr-4">
                            <strong>Service Alert</strong> – Heavy traffic near Main Gate. Expect 5-10 min delays on all routes.
                        </div>
                        <button
                            onClick={() => setShowAlert(false)}
                            className="absolute top-2 right-2 text-yellow-500 hover:text-yellow-700"
                        >
                            <X size={16} />
                        </button>
                    </div>
                )}

                {/* Route Info Header */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Your Route</div>
                        <div className="text-lg font-bold text-gray-800 flex items-center gap-2">
                            <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-sm">#{selectedRouteData?.RouteNo || '--'}</span>
                            {mockBusName}
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Driver</div>
                        <div className="text-sm font-bold text-gray-800">{mockDriverName}</div>
                    </div>
                </div>

                {/* Main Content Area */}
                {viewMode === 'map' ? (
                    <div className="animate-fade-in space-y-4">
                        {/* ETA Panel */}
                        <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-xl shadow-lg p-5 text-white flex items-center justify-between overflow-hidden relative">
                            <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full -mr-12 -mt-12 blur-2xl"></div>
                            <div className="relative z-10">
                                <div className="text-green-100 text-xs font-medium uppercase tracking-wider mb-1 flex items-center gap-1">
                                    <Clock size={12} /> ETA to Stop
                                </div>
                                <div className="text-5xl font-bold tracking-tighter">{eta.text}<span className="text-lg font-medium ml-1 opacity-80">{eta.sub}</span></div>
                            </div>
                            <div className="relative z-10 text-right space-y-1">
                                <div className="text-[10px] uppercase tracking-wide opacity-75">Next Stop</div>
                                <div className="font-bold text-lg opacity-100">{student?.stopName || 'Fetching...'}</div>
                                <div className="text-xs bg-white/20 px-2 py-1 rounded-full inline-flex items-center gap-1 mt-2">
                                    <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse"></span> On Time
                                </div>
                            </div>
                        </div>

                        {/* Real Live Map View */}
                        <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-[500px] relative z-0">
                            <MapContainer center={[startLat, startLng]} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                                <ChangeView center={[busLocation.lat, busLocation.lng]} />
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                <Marker position={[busLocation.lat, busLocation.lng]} icon={busIcon}>
                                    <Popup>
                                        <div className="text-center">
                                            <h3 className="font-bold">{mockBusName}</h3>
                                            <p className="text-xs text-green-600 font-bold">Moving Now...</p>
                                        </div>
                                    </Popup>
                                </Marker>
                                {stopMarkers.map((stop, idx) => (
                                    <Marker key={idx} position={[stop.lat, stop.lng]} icon={stopIcon}>
                                        <Popup>
                                            <div className="font-bold text-sm">{stop.BusStop}</div>
                                            <div className="text-xs">Arr: {stop.Arrival}</div>
                                        </Popup>
                                    </Marker>
                                ))}
                            </MapContainer>
                        </div>
                    </div>
                ) : (
                    /* Timeline View ("Where is my Train" Style) */
                    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden animate-fade-in">
                        <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-700 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Live Journey
                            </h3>
                            <span className="text-xs text-gray-500">Updated just now</span>
                        </div>
                        <div className="p-0">
                            {selectedRouteData?.Stops?.map((stop, index) => {
                                const isUserStop = stop.BusStop === student?.stopName;
                                const isFirst = index === 0;
                                const isLast = index === (selectedRouteData.Stops.length - 1);

                                return (
                                    <div key={index} className={`relative pl-8 pr-4 py-4 flex items-start group hover:bg-blue-50/50 transition-colors ${isUserStop ? 'bg-blue-50' : ''}`}>
                                        {/* Vertical Timeline Line */}
                                        {!isLast && (
                                            <div className="absolute left-[19px] top-8 bottom-0 w-0.5 bg-gray-200 group-hover:bg-blue-200 transition-colors"></div>
                                        )}

                                        {/* Dot/Icon */}
                                        <div className={`absolute left-3 top-5 w-4 h-4 rounded-full border-2 z-10 
                                            ${isUserStop ? 'bg-blue-500 border-blue-200 w-5 h-5 left-[10.5px]' : 'bg-white border-gray-300 group-hover:border-blue-400'}
                                        `}>
                                            {isUserStop && <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-20"></div>}
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <h4 className={`font-bold text-sm ${isUserStop ? 'text-blue-700' : 'text-gray-800'}`}>
                                                    {stop.BusStop}
                                                    {isUserStop && <span className="ml-2 text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded border border-blue-200">YOUR STOP</span>}
                                                </h4>
                                                <div className="text-right">
                                                    <div className="font-mono text-sm font-bold text-gray-900">{stop.Arrival}</div>
                                                    <div className="text-[10px] text-gray-400">Scheduled</div>
                                                </div>
                                            </div>

                                            {/* Contextual Info */}
                                            {isFirst && <div className="text-xs text-green-600 mt-1 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Starting Point</div>}
                                            {isLast && <div className="text-xs text-red-500 mt-1 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> Destination</div>}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentTracker;
