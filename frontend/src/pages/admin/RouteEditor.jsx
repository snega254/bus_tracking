import { useState, useEffect } from 'react';
import { Plus, Search, Trash2, GripVertical, Save } from 'lucide-react';
import CONFIG from '../../config';

const RouteEditor = () => {
    const [routes, setRoutes] = useState([]);
    const [selectedRouteId, setSelectedRouteId] = useState(null);
    const [stops, setStops] = useState([]);
    const [currentRouteName, setCurrentRouteName] = useState('');

    // Fetch Route List
    useEffect(() => {
        fetch(`${CONFIG.API_BASE_URL}/api/routes`)
            .then(res => res.json())
            .then(data => {
                setRoutes(data);
                if (data.length > 0) setSelectedRouteId(data[0]._id);
            })
            .catch(err => console.error('Error fetching routes:', err));
    }, []);

    // Fetch Specific Route Details
    useEffect(() => {
        if (selectedRouteId) {
            fetch(`${CONFIG.API_BASE_URL}/api/routes/${selectedRouteId}`)
                .then(res => res.json())
                .then(data => {
                    setStops(data.Stops || []);
                    setCurrentRouteName(`Route ${data.RouteNo}`);
                })
                .catch(err => console.error('Error fetching route details:', err));
        }
    }, [selectedRouteId]);

    return (
        <div className="flex h-full p-6 gap-6">
            {/* Left Sidebar: Route List */}
            <div className="w-1/3 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
                <div className="p-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800 mb-3">Routes</h2>
                    <div className="relative mb-3">
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                        <input type="text" placeholder="Search routes..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center gap-2 font-medium transition-colors">
                        <Plus size={18} /> Add Route
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {routes.map(r => (
                        <div
                            key={r._id}
                            onClick={() => setSelectedRouteId(r._id)}
                            className={`p-3 rounded-lg cursor-pointer flex items-center justify-between transition-colors ${selectedRouteId === r._id ? 'bg-blue-50 border border-blue-100 text-blue-700' : 'hover:bg-gray-50 text-gray-600'}`}
                        >
                            <span className="font-medium">Route {r.RouteNo}</span>
                            {/* We don't have stop counts in list view API yet, but that's fine for now */}
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Content: Route Details */}
            <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Route Name</label>
                        <input
                            type="text"
                            value={currentRouteName}
                            readOnly
                            className="text-xl font-bold text-gray-800 border-b border-dashed border-gray-300 focus:border-blue-500 bg-transparent focus:outline-none pb-1 w-full"
                        />
                    </div>
                    <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2 font-medium shadow-sm">
                        <Save size={18} /> Save Changes
                    </button>
                </div>

                <div className="p-6 flex-1 overflow-y-auto">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-gray-700">Stops Sequence</h3>
                        <button className="text-sm text-blue-600 font-medium hover:underline">+ Add Stop</button>
                    </div>

                    <div className="border rounded-lg overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase">
                                <tr>
                                    <th className="px-4 py-3 w-10"></th>
                                    <th className="px-4 py-3">Order</th>
                                    <th className="px-4 py-3">Stop Name</th>
                                    <th className="px-4 py-3">Arrival</th>
                                    <th className="px-4 py-3">Departure</th>
                                    <th className="px-4 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {stops.map((stop, index) => (
                                    <tr key={index} className="hover:bg-gray-50 group">
                                        <td className="px-4 py-3 text-gray-300 group-hover:text-gray-500 cursor-move">
                                            <GripVertical size={16} />
                                        </td>
                                        <td className="px-4 py-3 text-gray-500 font-mono">{index + 1}</td>
                                        <td className="px-4 py-3 font-medium text-gray-800">{stop.BusStop}</td>
                                        <td className="px-4 py-3 text-gray-500 font-mono text-xs">{stop.Arrival}</td>
                                        <td className="px-4 py-3 text-gray-500 font-mono text-xs">{stop.Depature}</td>
                                        <td className="px-4 py-3 text-right">
                                            <button className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {stops.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="text-center py-8 text-gray-400">
                                            No stops defined for this route.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RouteEditor;
