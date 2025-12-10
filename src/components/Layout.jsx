import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { FaHome, FaChartLine, FaMapMarkedAlt } from 'react-icons/fa';

const Layout = () => {
    return (
        <div className="min-h-screen text-white font-sans selection:bg-cyan-500 selection:text-white">
            {/* Navbar */}
            <nav className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/10 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-2">
                            <img src="https://cdn-icons-png.flaticon.com/512/4052/4052984.png" alt="Logo" className="h-8 w-8 animate-pulse" />
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                                Weather App
                            </span>
                        </div>
                        <div className="flex space-x-4">
                            <NavLink to="/" className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${isActive ? 'bg-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]' : 'hover:bg-white/5 hover:text-cyan-200'}`}>
                                <FaHome /> Home
                            </NavLink>
                            <NavLink to="/dashboard" className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${isActive ? 'bg-purple-500/20 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 'hover:bg-white/5 hover:text-purple-200'}`}>
                                <FaChartLine /> Dashboard
                            </NavLink>
                            <NavLink to="/map" className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${isActive ? 'bg-green-500/20 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.3)]' : 'hover:bg-white/5 hover:text-green-200'}`}>
                                <FaMapMarkedAlt /> Map
                            </NavLink>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="pt-20 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
