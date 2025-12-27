import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Smartphone, GraduationCap, BookOpen, MapPin, Bus, Mail, Lock } from 'lucide-react';
import CONFIG from '../config';

const StudentSignup = () => {
    const [formData, setFormData] = useState({
        name: '',
        rollNo: '',
        email: '',
        password: '',
        department: '',
        year: '',
        programme: 'B.E',
        mobile: '',
        busRoute: '',
        stopName: ''
    });
    const [routes, setRoutes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`${CONFIG.API_BASE_URL}/api/routes`)
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setRoutes(data);
                } else {
                    console.error('API did not return an array:', data);
                    setRoutes([]);
                }
            })
            .catch(err => console.error('Error fetching routes:', err));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch(`${CONFIG.API_BASE_URL}/api/students/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            if (data.success) {
                alert('Registration successful! Please login.');
                navigate('/student/login');
            } else {
                setError(data.error || 'Registration failed');
            }
        } catch (err) {
            setError('Could not connect to server');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-6 lg:px-8">
            <div className="max-w-md mx-auto">
                <div className="flex justify-center mb-6">
                    <div className="p-3 bg-blue-100 rounded-2xl">
                        <GraduationCap className="text-blue-600" size={48} />
                    </div>
                </div>
                <h2 className="text-center text-3xl font-extrabold text-gray-900">Student Registration</h2>
                <p className="mt-2 text-center text-sm text-gray-600 mb-8">
                    Fill in your details to get started
                </p>

                <div className="bg-white py-8 px-6 shadow-xl rounded-2xl border border-gray-100 shadow-blue-100/50">
                    <form className="space-y-4" onSubmit={handleSignup}>
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <input
                                        name="name"
                                        type="text"
                                        required
                                        className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                                        placeholder="Your Name"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Roll Number</label>
                                    <div className="relative">
                                        <BookOpen className="absolute left-3 top-3 text-gray-400" size={18} />
                                        <input
                                            name="rollNo"
                                            type="text"
                                            required
                                            className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-sm"
                                            placeholder="21BE001"
                                            value={formData.rollNo}
                                            onChange={(e) => {
                                                const val = e.target.value.toUpperCase();
                                                setFormData(prev => ({ ...prev, rollNo: val }));
                                            }}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Mobile</label>
                                    <div className="relative">
                                        <Smartphone className="absolute left-3 top-3 text-gray-400" size={18} />
                                        <input
                                            name="mobile"
                                            type="tel"
                                            required
                                            className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-sm"
                                            placeholder="Phone"
                                            value={formData.mobile}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <input
                                        name="email"
                                        type="email"
                                        required
                                        className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                                        placeholder="yourname@gmail.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <input
                                        name="password"
                                        type="password"
                                        required
                                        className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                                        placeholder="Create a password"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Dept</label>
                                    <input
                                        name="department"
                                        type="text"
                                        required
                                        className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                                        placeholder="CSE"
                                        value={formData.department}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Year</label>
                                    <input
                                        name="year"
                                        type="text"
                                        required
                                        className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                                        placeholder="III"
                                        value={formData.year}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Programme</label>
                                <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
                                    {['B.E', 'B.Tech'].map(p => (
                                        <button
                                            key={p}
                                            type="button"
                                            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${formData.programme === p ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                            onClick={() => setFormData(prev => ({ ...prev, programme: p }))}
                                        >
                                            {p}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Assigned Route</label>
                                <div className="relative">
                                    <Bus className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <select
                                        name="busRoute"
                                        required
                                        className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all appearance-none"
                                        value={formData.busRoute}
                                        onChange={(e) => {
                                            handleChange(e);
                                            setFormData(prev => ({ ...prev, stopName: '' })); // Reset stop when route changes
                                        }}
                                    >
                                        <option value="">Select Route</option>
                                        {routes.map(r => (
                                            <option key={r._id} value={r.RouteNo}>{r.RouteNo}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Boarding Point</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <select
                                        name="stopName"
                                        required
                                        className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all appearance-none"
                                        value={formData.stopName}
                                        onChange={handleChange}
                                        disabled={!formData.busRoute}
                                    >
                                        <option value="">{formData.busRoute ? 'Select Stop' : 'Select Route First'}</option>
                                        {Array.isArray(routes) && routes.find(r => r.RouteNo.toString() === formData.busRoute.toString())?.Stops?.map((stop, idx) => (
                                            <option key={idx} value={stop.BusStop}>{stop.BusStop}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 text-white font-bold bg-blue-600 rounded-xl hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-blue-200 disabled:opacity-50 mt-4"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>

                        <div className="text-center pt-4">
                            <Link to="/student/login" className="text-sm text-gray-500 hover:text-blue-600 font-medium">
                                Already have an account? <span className="font-bold text-blue-600">Login</span>
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default StudentSignup;
