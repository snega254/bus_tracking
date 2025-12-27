import React from 'react';
import { Calendar, Download, Search, AlertCircle } from 'lucide-react';

const History = () => {
    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Trip History</h1>
                    <p className="text-gray-500">Archives of past trips and incidents</p>
                </div>
                <button className="px-4 py-2 border border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50 font-medium flex items-center gap-2">
                    <Download size={18} /> Export CSV
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                {/* Filters */}
                <div className="p-4 border-b border-gray-100 flex flex-wrap gap-4 items-center">
                    <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-600">
                        <Calendar size={16} className="text-gray-400" />
                        <span>Last 7 Days</span>
                    </div>
                    <div className="relative flex-1 max-w-xs">
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
                        <input type="text" placeholder="Filter by Bus No..." className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
                    </div>
                </div>

                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase">
                        <tr>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Bus No</th>
                            <th className="px-6 py-4">Trip Start</th>
                            <th className="px-6 py-4">Trip End</th>
                            <th className="px-6 py-4">Duration</th>
                            <th className="px-6 py-4">Issues</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        <HistoryRow date="Dec 15, 2024" bus="B-04" start="7:30 AM" end="8:45 AM" dur="1h 15m" />
                        <HistoryRow date="Dec 15, 2024" bus="B-08" start="7:35 AM" end="8:50 AM" dur="1h 15m" />
                        <HistoryRow date="Dec 15, 2024" bus="B-10" start="7:40 AM" end="9:10 AM" dur="1h 30m" issue="Delayed (Traffic)" />
                        <HistoryRow date="Dec 14, 2024" bus="B-04" start="7:30 AM" end="8:40 AM" dur="1h 10m" />
                        <HistoryRow date="Dec 14, 2024" bus="B-08" start="7:35 AM" end="8:45 AM" dur="1h 10m" />
                    </tbody>
                </table>

                <div className="p-4 border-t border-gray-100 text-center text-xs text-gray-400">
                    Showing last 5 records
                </div>
            </div>
        </div>
    );
};

const HistoryRow = ({ date, bus, start, end, dur, issue }) => (
    <tr className="hover:bg-gray-50 transition-colors">
        <td className="px-6 py-4 text-gray-600">{date}</td>
        <td className="px-6 py-4 font-bold text-gray-900">{bus}</td>
        <td className="px-6 py-4 text-gray-600">{start}</td>
        <td className="px-6 py-4 text-gray-600">{end}</td>
        <td className="px-6 py-4 text-gray-600 bg-gray-50/50 font-mono">{dur}</td>
        <td className="px-6 py-4">
            {issue ? (
                <span className="inline-flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded text-xs font-bold">
                    <AlertCircle size={12} /> {issue}
                </span>
            ) : (
                <span className="text-gray-300">-</span>
            )}
        </td>
    </tr>
);

export default History;
