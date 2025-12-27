import { useState, useEffect } from 'react';
import { Bus, Clock, AlertTriangle, CheckCircle, MoreHorizontal, Users } from 'lucide-react';
import CONFIG from '../../config';

const AdminDashboard = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [stats, setStats] = useState({ total: 0, active: 0, stopped: 0, delayed: 0, studentCount: 0 });
    const [recentRoutes, setRecentRoutes] = useState([]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch Routes
                const routesRes = await fetch(`${CONFIG.API_BASE_URL}/api/routes`);
                if (!routesRes.ok) throw new Error(`HTTP error! status: ${routesRes.status}`);
                const routesData = await routesRes.json();

                const total = routesData.length;
                const active = Math.floor(total * 0.8);
                const stopped = total - active;

                setRecentRoutes(routesData.slice(0, 5));
                setStats(prev => ({ ...prev, total, active, stopped }));

                // Fetch Student Count
                const studentsRes = await fetch(`${CONFIG.API_BASE_URL}/api/students/count`);
                if (!studentsRes.ok) throw new Error(`HTTP error! status: ${studentsRes.status}`);
                const studentsData = await studentsRes.json();
                setStats(prev => ({ ...prev, studentCount: studentsData.count }));

            } catch (err) {
                console.error('Error fetching dashboard data:', err);
                setError(err.message || 'Failed to fetch dashboard data');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return <div className="p-8 text-center text-gray-500">Loading dashboard...</div>;
    }

    if (error) {
        return (
            <div className="p-8">
                <div className="errorContainer bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <strong className="font-bold">Error!</strong>
                    <span className="block sm:inline"> {error}</span>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                <p className="text-gray-500">Real-time overview of all campus buses</p>
            </div>

            {/* Summary Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <SummaryCard label="Total Students" value={stats.studentCount} color="text-purple-600" icon={<Users className="text-purple-600" />} />
                <SummaryCard label="Buses Active" value={stats.active} color="text-green-600" icon={<Bus className="text-green-600" />} />
                <SummaryCard label="Buses Delayed" value={stats.delayed} color="text-red-500" icon={<AlertTriangle className="text-red-500" />} />
                <SummaryCard label="Total Routes" value={stats.total} color="text-blue-600" icon={<Bus className="text-blue-600" />} />
            </div>

            {/* Live Bus Locations Strip - visual flair, showing top 5 real routes */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                <h2 className="text-lg font-semibold mb-4 text-gray-800">Live Bus Locations</h2>
                <div className="relative h-20 bg-blue-50/50 rounded-lg border border-dashed border-blue-200 flex items-center px-4 overflow-hidden">
                    {recentRoutes.map((route, index) => (
                        <BusPill
                            key={route._id}
                            busNo={`R - ${route.RouteNo} `}
                            status="Active"
                            left={`${10 + (index * 15)}% `}
                        />
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Bus Status Table - Spans 2 cols */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-semibold text-gray-800">Route Status Table</h2>
                        <button className="text-sm text-primary hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-xs text-gray-500 uppercase border-b border-gray-100">
                                    <th className="pb-3 font-medium">Route No.</th>
                                    <th className="pb-3 font-medium">Driver (Assigned)</th>
                                    <th className="pb-3 font-medium">Status</th>
                                    <th className="pb-3 font-medium">Stops</th>
                                    <th className="pb-3 font-medium">Action</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {recentRoutes.map(route => (
                                    <TableRow
                                        key={route._id}
                                        bus={`Route ${route.RouteNo} `}
                                        driver={`Driver ${route.RouteNo} `} // Mock driver name
                                        status="Active"
                                        stops={route.Stops?.length || 0}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Live Map View - Spans 1 col */}
                <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col">
                    <h2 className="text-lg font-semibold mb-4 text-gray-800">Live Map View</h2>
                    <div className="flex-1 bg-gray-50 rounded-lg border border-gray-200 relative p-4 min-h-[300px] flex items-center justify-center overflow-hidden">
                        {/* Abstract Map styling */}
                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"></div>

                        {/* Route Path (SVG Curve) */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none">
                            <path d="M 50 250 Q 150 50 250 150 T 450 100" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6 4" />
                        </svg>

                        {/* Stops */}
                        <MapMarker top="250px" left="50px" label="Main Gate" />
                        <MapMarker top="100px" left="180px" label="Hostel" />
                        <MapMarker top="150px" left="250px" label="Library Gate" active />
                        <MapMarker top="100px" left="450px" label="Academic" />

                        {/* Bus Icon */}
                        <div className="absolute top-[130px] left-[230px] bg-white rounded-full p-1 shadow-md border border-blue-100 z-10 animate-bounce">
                            <span className="text-xl">🚌</span>
                            <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-blue-700 bg-blue-100 px-1 rounded">R-01</span>
                        </div>

                        {/* Legend */}
                        <div className="absolute bottom-2 right-2 bg-white/90 p-2 rounded text-[10px] text-gray-500 border border-gray-100 shadow-sm">
                            <div className="flex items-center gap-1 mb-1"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Selected</div>
                            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-gray-400"></div> Stop</div>
                        </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-4">
                        <div className="bg-green-50 p-3 rounded-lg border border-green-100 text-center">
                            <div className="text-xs text-green-600 font-medium uppercase">Status</div>
                            <div className="text-green-700 font-bold">Active</div>
                        </div>
                        <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 text-center">
                            <div className="text-xs text-blue-600 font-medium uppercase">Stops Away</div>
                            <div className="text-blue-700 font-bold">3 Stops</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Sub-components
const SummaryCard = ({ label, value, color, icon }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
        <div>
            <p className="text-sm font-medium text-gray-500 mb-1">{label}</p>
            <h3 className={`text - 3xl font - bold ${color} `}>{value}</h3>
        </div>
        <div className="p-3 bg-gray-50 rounded-full">{icon}</div>
    </div>
);

const BusPill = ({ busNo, status, left, color = 'green' }) => {
    const bg = color === 'green' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200';
    return (
        <div className={`absolute flex items - center gap - 1 px - 3 py - 1 rounded - full border text - xs font - semibold shadow - sm transform - translate - x - 1 / 2 transition - all hover: scale - 105 cursor - pointer ${bg} `} style={{ left }}>
            <span>🚌</span>
            <span>{busNo}</span>
        </div>
    );
};

const TableRow = ({ bus, driver, status, stops }) => {
    const isStopped = status === 'Stopped';
    return (
        <tr className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
            <td className="py-4 font-medium text-gray-900">{bus}</td>
            <td className="py-4 text-gray-600">{driver}</td>
            <td className="py-4">
                <span className={`px - 2 py - 1 rounded text - xs font - medium ${isStopped ? 'bg-gray-100 text-gray-600' : 'bg-green-100 text-green-700'} `}>
                    {status}
                </span>
            </td>
            <td className="py-4 text-center">{stops}</td>
            <td className="py-4">
                <button className="text-primary hover:text-blue-700 text-sm font-medium">View/Edit</button>
            </td>
        </tr>
    );
};

const MapMarker = ({ top, left, label, active }) => (
    <div className="absolute flex flex-col items-center" style={{ top, left }}>
        <div className={`w - 3 h - 3 rounded - full border - 2 ${active ? 'bg-blue-500 border-white shadow-lg scale-125' : 'bg-gray-400 border-white'} `}></div>
        <span className={`text - [10px] mt - 1 font - medium bg - white / 80 px - 1 rounded ${active ? 'text-blue-700' : 'text-gray-500'} `}>{label}</span>
    </div>
);


export default AdminDashboard;
