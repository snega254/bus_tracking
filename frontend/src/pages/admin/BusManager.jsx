import { useState, useEffect } from 'react';
import { Bus, Edit, Search, PlusCircle, Phone } from 'lucide-react';
import CONFIG from '../../config';

const BusManager = () => {
    const [buses, setBuses] = useState([]);

    useEffect(() => {
        fetch(`${CONFIG.API_BASE_URL}/api/routes`)
            .then(res => res.json())
            .then(data => setBuses(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Bus Manager</h1>
                    <p className="text-gray-500">Manage fleet, drivers, and assignments</p>
                </div>
                <button className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-200 font-medium flex items-center gap-2 transition-transform active:scale-95">
                    <PlusCircle size={20} /> Add New Bus
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Toolbar */}
                <div className="p-4 border-b border-gray-100 flex gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                        <input type="text" placeholder="Search bus number, driver..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <select className="p-2 border border-gray-200 rounded-lg text-sm text-gray-600 bg-gray-50">
                        <option>All Status</option>
                        <option>Active</option>
                        <option>Inactive</option>
                        <option>Maintenance</option>
                    </select>
                </div>

                {/* Table */}
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase">
                        <tr>
                            <th className="px-6 py-4">Bus Details</th>
                            <th className="px-6 py-4">Assigned Route</th>
                            <th className="px-6 py-4">Driver Info</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {buses.map(bus => (
                            <BusRow
                                key={bus._id}
                                busNo={`Bus-${bus.RouteNo}`} // Mock Bus Number keying off Route
                                plate={`TN 39 ${1000 + bus.RouteNo}`} // Mock Plate
                                route={`Route ${bus.RouteNo}`}
                                driver={`Driver ${bus.RouteNo}`}
                                phone={`98765${String(bus.RouteNo).padStart(5, '0')}`}
                                status="Active"
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const BusRow = ({ busNo, plate, route, driver, phone, status }) => {
    const isActive = status === 'Active';
    return (
        <tr className="hover:bg-blue-50/50 transition-colors group">
            <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                        <Bus size={20} />
                    </div>
                    <div>
                        <div className="font-bold text-gray-900">{busNo}</div>
                        <div className="text-xs text-gray-500">{plate}</div>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 font-medium text-gray-700">{route}</td>
            <td className="px-6 py-4">
                <div className="font-medium text-gray-900">{driver}</div>
                <div className="text-xs text-gray-500 flex items-center gap-1">
                    <Phone size={10} /> {phone}
                </div>
            </td>
            <td className="px-6 py-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {status}
                </span>
            </td>
            <td className="px-6 py-4 text-right">
                <button className="text-gray-400 hover:text-blue-600 font-medium text-sm inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Edit size={16} /> Edit
                </button>
            </td>
        </tr>
    );
};

export default BusManager;
