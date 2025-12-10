import React, { useEffect, useState } from 'react';
import { getWeather, getForecast, getWeatherBackgroundImage } from '../services/weatherApi';
import { formatDateTime } from '../utils/dateFormatter';
import ForecastList from '../components/ForecastList';
import { FaTemperatureHigh, FaWind, FaTint, FaSun, FaCloud } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [bgImage, setBgImage] = useState('');
    const [dateTime, setDateTime] = useState({ day: '', date: '', time: '' });
    const [searchCity, setSearchCity] = useState('');

    const fetchWeatherData = async (city) => {
        try {
            setLoading(true);
            setError(null);

            const weatherData = await getWeather(city);
            const forecastData = await getForecast(city);

            setWeather(weatherData);
            setForecast(forecastData);
            setBgImage(getWeatherBackgroundImage(weatherData.weather[0].main));
            setDateTime(formatDateTime(weatherData.timezone));

            localStorage.setItem('lastCity', city);
        } catch (err) {
            setError('City not found. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const lastCity = localStorage.getItem('lastCity') || 'Wah Cantt';
        fetchWeatherData(lastCity);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchCity.trim()) {
            fetchWeatherData(searchCity);
            setSearchCity('');
        }
    };

    // Clock ticker
    useEffect(() => {
        if (!weather) return;
        const timer = setInterval(() => {
            setDateTime(formatDateTime(weather.timezone));
        }, 60000); // Update every minute
        return () => clearInterval(timer);
    }, [weather]);

    if (loading) return (
        <div className="flex justify-center items-center min-h-screen text-white text-xl">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400 mr-4"></div>
            Loading...
        </div>
    );

    if (error) return (
        <div className="flex flex-col justify-center items-center min-h-screen text-white gap-4">
            <p className="text-red-400 text-xl">{error}</p>
            <button
                onClick={() => fetchWeatherData('Wah Cantt')}
                className="bg-cyan-600 hover:bg-cyan-700 px-6 py-2 rounded-full transition"
            >
                Go Home
            </button>
        </div>
    );

    return (
        <div className="relative min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center p-4">
            {/* Dynamic Background */}
            <div
                className="fixed inset-0 -z-10 bg-cover bg-center transition-all duration-1000 ease-in-out"
                style={{ backgroundImage: `url(${bgImage})` }}
            >
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="w-full max-w-md mb-8 relative z-10">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search city..."
                        value={searchCity}
                        onChange={(e) => setSearchCity(e.target.value)}
                        className="w-full bg-white/20 backdrop-blur-md border border-white/30 rounded-full py-3 px-6 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-lg text-lg"
                    />
                    <button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full p-2 w-10 h-10 flex items-center justify-center transition">
                        🔍
                    </button>
                </div>
            </form>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-4xl bg-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-10 shadow-2xl border border-white/20 text-center relative overflow-hidden"
            >
                {/* Date & Time Header */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 border-b border-white/10 pb-4">
                    <div className="text-left">
                        <h2 className="text-3xl font-bold text-white drop-shadow-md">{weather.name}, {weather.sys.country}</h2>
                        <p className="text-cyan-200 text-lg">{dateTime.day}, {dateTime.date}</p>
                    </div>
                    <div className="text-right mt-2 md:mt-0">
                        <p className="text-5xl font-mono text-white drop-shadow-lg tracking-wider">{dateTime.time}</p>
                    </div>
                </div>

                {/* Main Weather */}
                <div className="flex flex-col md:flex-row justify-center items-center mb-10 gap-8">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                        <img
                            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                            alt="weather icon"
                            className="relative h-40 w-40 drop-shadow-2xl animate-float"
                        />
                    </div>
                    <div>
                        <div className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-100 drop-shadow-lg">
                            {Math.round(weather.main.temp)}°
                        </div>
                        <p className="text-2xl text-cyan-200 capitalize font-medium tracking-wide">{weather.weather[0].description}</p>
                    </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {[
                        { icon: FaTint, label: 'Humidity', value: `${weather.main.humidity}%`, color: 'text-blue-400' },
                        { icon: FaWind, label: 'Wind Speed', value: `${weather.wind.speed} m/s`, color: 'text-gray-300' },
                        { icon: FaTemperatureHigh, label: 'Feels Like', value: `${Math.round(weather.main.feels_like)}°C`, color: 'text-orange-400' },
                        { icon: FaCloud, label: 'Pressure', value: `${weather.main.pressure} hPa`, color: 'text-white' }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-white/5 p-4 rounded-xl flex flex-col items-center gap-2 hover:bg-white/10 transition border border-white/5 shadow-inner">
                            <item.icon className={`${item.color} text-2xl`} />
                            <span className="text-xs text-gray-300 uppercase tracking-wider">{item.label}</span>
                            <span className="text-lg font-bold text-white">{item.value}</span>
                        </div>
                    ))}
                </div>

                {/* 5-Day Forecast */}
                <ForecastList forecast={forecast} />

            </motion.div>
        </div>
    );
};

export default Home;
