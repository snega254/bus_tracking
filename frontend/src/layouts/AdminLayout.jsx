import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Map, Bus, Bell, History as HistoryIcon, LogOut, Users } from 'lucide-react';

const AdminLayout = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Implement logout logic
        alert('Logged out');
        navigate('/');
    };

    const navItems = [
        { name: 'Dashboard', path: 'dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Route Editor', path: 'routes', icon: <Map size={20} /> },
        { name: 'Bus Manager', path: 'buses', icon: <Bus size={20} /> },
        { name: 'Students', path: 'students', icon: <Users size={20} /> },
        { name: 'Notifications', path: 'notifications', icon: <Bell size={20} /> },
        { name: 'History', path: 'history', icon: <HistoryIcon size={20} /> },
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-sidebar text-white flex flex-col fixed h-full">
                <div className="p-6 border-b border-blue-900">
                    <h1 className="text-xl font-bold">Bus Tracker Admin</h1>
                    <p className="text-xs text-blue-300 mt-1">Management Portal</p>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                    ? 'bg-blue-600 text-white shadow-md'
                                    : 'text-blue-100 hover:bg-blue-900'
                                }`
                            }
                        >
                            {item.icon}
                            <span className="font-medium">{item.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-blue-900">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-red-300 hover:bg-red-900/20 hover:text-red-200 rounded-lg transition-colors"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ml-64 flex-1 overflow-auto">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
