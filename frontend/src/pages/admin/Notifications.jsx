import React from 'react';
import { Bell, Clock, Trash2, Check, AlertTriangle, Info } from 'lucide-react';

const Notifications = () => {
    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Notifications</h1>
                    <p className="text-gray-500">System alerts and broadcast messages</p>
                </div>
                <button className="text-blue-600 font-medium hover:underline text-sm">Mark all as read</button>
            </div>

            <div className="space-y-4">
                <div className="text-xs font-bold text-gray-400 uppercase mb-2">Today</div>

                <NotificationItem
                    title="Bus Delay Warning"
                    message="Bus B-08 temporarily merged with B-10. Expected delay of 15 min."
                    time="10:30 AM"
                    type="warning"
                    isRead={false}
                />

                <NotificationItem
                    title="System Maintenance"
                    message="Scheduled server maintenance tonight at 11:00 PM."
                    time="9:00 AM"
                    type="info"
                    isRead={true}
                />

                <div className="text-xs font-bold text-gray-400 uppercase mt-6 mb-2">Yesterday</div>

                <NotificationItem
                    title="Route Change"
                    message="Main Route A has been updated with a new stop at South Gate."
                    time="Yesterday, 4:00 PM"
                    type="info"
                    isRead={true}
                />
            </div>
        </div>
    );
};

const NotificationItem = ({ title, message, time, type, isRead }) => {
    const isWarning = type === 'warning';
    return (
        <div className={`bg-white p-5 rounded-xl border ${isRead ? 'border-gray-100 opacity-75' : 'border-blue-100 shadow-sm'} flex gap-4 transition-all hover:shadow-md`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isWarning ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
                {isWarning ? <AlertTriangle size={20} /> : <Info size={20} />}
            </div>
            <div className="flex-1">
                <div className="flex justify-between items-start">
                    <h3 className={`font-bold ${isRead ? 'text-gray-700' : 'text-gray-900'}`}>{title}</h3>
                    <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={12} /> {time}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{message}</p>

                {!isRead && (
                    <div className="flex gap-3 mt-3">
                        <button className="text-xs font-bold text-blue-600 hover:bg-blue-50 px-2 py-1 rounded transition-colors">Mark as Inactive</button>
                        <button className="text-xs font-bold text-gray-400 hover:text-gray-600">Dismiss</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notifications;
