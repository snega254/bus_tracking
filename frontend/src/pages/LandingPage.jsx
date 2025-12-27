import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bus, GraduationCap, LayoutDashboard, ChevronRight } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();

    const roles = [
        {
            id: 'student',
            title: 'Student Tracker',
            description: 'Track your bus in real-time and view schedules.',
            icon: <GraduationCap className="w-12 h-12 mb-4 text-blue-500" />,
            path: '/student/login',
            color: 'hover:border-blue-500 hover:shadow-blue-500/30'
        },
        {
            id: 'driver',
            title: 'Driver App',
            description: 'Manage your trips and share live location.',
            icon: <Bus className="w-12 h-12 mb-4 text-green-500" />,
            path: '/driver',
            color: 'hover:border-green-500 hover:shadow-green-500/30'
        },
        {
            id: 'admin',
            title: 'Admin Portal',
            description: 'Manage routes, buses, and monitor fleet status.',
            icon: <LayoutDashboard className="w-12 h-12 mb-4 text-purple-500" />,
            path: '/admin',
            color: 'hover:border-purple-500 hover:shadow-purple-500/30'
        }
    ];

    return (
        <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[100px]" />
            </div>

            <div className="z-10 max-w-5xl w-full">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 mb-6 tracking-tight">
                        KASC Bus Tracking System
                    </h1>
                    <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
                        Select your role to access the appropriate dashboard.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {roles.map((role) => (
                        <div
                            key={role.id}
                            onClick={() => navigate(role.path)}
                            className={`
                group cursor-pointer 
                bg-neutral-900/50 backdrop-blur-xl border border-neutral-800 
                p-8 rounded-3xl transition-all duration-300 transform hover:-translate-y-2
                ${role.color} hover:border-opacity-100 hover:shadow-2xl
                flex flex-col items-center text-center
              `}
                        >
                            <div className="bg-neutral-800/50 p-6 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                                {role.icon}
                            </div>
                            <h2 className="text-2xl font-semibold mb-3 text-neutral-200 group-hover:text-white">
                                {role.title}
                            </h2>
                            <p className="text-neutral-400 mb-8 leading-relaxed">
                                {role.description}
                            </p>

                            <div className="mt-auto flex items-center text-sm font-medium text-neutral-500 group-hover:text-white transition-colors">
                                <span>Enter Portal</span>
                                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-neutral-600 text-sm">
                        © {new Date().getFullYear()} KASC Bus Tracking System. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
