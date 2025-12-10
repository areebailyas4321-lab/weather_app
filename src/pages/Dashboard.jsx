import React, { useState, useEffect } from 'react';
import { getWeather, getForecast } from '../services/weatherApi';
import { FaSearch, FaTrash, FaPlus, FaTint, FaWind } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import ForecastList from '../components/ForecastList';
import WeatherBackground from '../components/WeatherBackground';

const Dashboard = () => {
    const [city, setCity] = useState('');
    const [citiesData, setCitiesData] = useState([]);
    const [error, setError] = useState('');

    // Load from local storage on mount
    useEffect(() => {
        const storedCities = JSON.parse(localStorage.getItem('dashboardCities'));
        if (storedCities) {
            setCitiesData(storedCities);
        }
    }, []);

    // Save to local storage whenever citiesData changes
    useEffect(() => {
        localStorage.setItem('dashboardCities', JSON.stringify(citiesData));
    }, [citiesData]);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!city) return;
        try {
            setError('');
            // Check if already added
            if (citiesData.some(c => c.weather.name.toLowerCase() === city.toLowerCase())) {
                setError('City already added');
                return;
            }

            const weatherData = await getWeather(city);
            const forecastData = await getForecast(city);
            // No need to store bgImage individually anymore, handled globally or simple glass card

            const newCityData = {
                weather: weatherData,
                forecast: forecastData,
                id: Date.now() // unique id
            };

            setCitiesData([...citiesData, newCityData]);
            setCity('');
        } catch (err) {
            setError('City not found');
        }
    };

    const removeCity = (id) => {
        setCitiesData(citiesData.filter(c => c.id !== id));
    };

    // Determine global background condition (use first city or default)
    const activeCondition = citiesData.length > 0 ? citiesData[0].weather.weather[0].main : 'Clear';

    return (
        <div className="min-h-screen pt-20 px-4 pb-10 relative">
            {/* Global Background & Animation */}
            <WeatherBackground weatherCondition={activeCondition} />

            <h2 className="text-4xl font-extrabold mb-10 text-center text-white drop-shadow-md">
                Weather Dashboard
            </h2>

            <form onSubmit={handleSearch} className="flex gap-4 justify-center mb-12">
                <div className="relative w-full max-w-lg">
                    <input
                        type="text"
                        placeholder="Search City..."
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-white/20 backdrop-blur-xl border border-white/30 rounded-full py-4 px-8 pl-14 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition shadow-xl text-lg"
                    />
                    <FaSearch className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-300 text-xl" />
                </div>
                <button type="submit" className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-4 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all flex items-center gap-2">
                    <FaPlus /> Add
                </button>
            </form>
            {error && <p className="text-red-400 text-center mb-6 text-lg font-semibold">{error}</p>}

            <div className="flex flex-col gap-10 items-center w-full">
                <AnimatePresence>
                    {citiesData.map((data) => (
                        <motion.div
                            key={data.id}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            layout
                            className="w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl relative group bg-white/10 backdrop-blur-xl border border-white/20"
                        >
                            <div className="relative z-10 p-8 md:p-10 flex flex-col items-center text-center">
                                <button
                                    onClick={() => removeCity(data.id)}
                                    className="absolute top-6 right-6 text-white/50 hover:text-red-500 transition-colors p-2 bg-black/10 rounded-full hover:bg-black/30"
                                >
                                    <FaTrash size={20} />
                                </button>

                                {/* City Header */}
                                <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 text-shadow-lg">{data.weather.name}</h3>
                                <p className="text-xl text-cyan-200 mb-8 font-medium tracking-wide">{data.weather.sys.country}</p>

                                {/* Main Stats */}
                                <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mb-10 w-full">
                                    <div className="flex items-center">
                                        <img
                                            src={`https://openweathermap.org/img/wn/${data.weather.weather[0].icon}@4x.png`}
                                            alt={data.weather.weather[0].description}
                                            className="w-32 h-32 md:w-40 md:h-40 drop-shadow-xl animate-float"
                                        />
                                        <div className="text-left ml-4">
                                            <p className="text-7xl md:text-8xl font-black text-white drop-shadow-md">{Math.round(data.weather.main.temp)}°</p>
                                            <p className="text-2xl text-gray-200 capitalize font-medium">{data.weather.weather[0].description}</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 shadow-inner w-full max-w-md">
                                        <div className="flex flex-col items-center">
                                            <FaTint className="text-blue-300 text-2xl mb-1" />
                                            <span className="text-sm text-gray-400 uppercase">Humidity</span>
                                            <span className="text-xl font-bold text-white">{data.weather.main.humidity}%</span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <FaWind className="text-gray-300 text-2xl mb-1" />
                                            <span className="text-sm text-gray-400 uppercase">Wind</span>
                                            <span className="text-xl font-bold text-white">{data.weather.wind.speed} m/s</span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <span className="text-sm text-gray-400 uppercase">High</span>
                                            <span className="text-xl font-bold text-white">{Math.round(data.weather.main.temp_max)}°</span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <span className="text-sm text-gray-400 uppercase">Low</span>
                                            <span className="text-xl font-bold text-white">{Math.round(data.weather.main.temp_min)}°</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Forecast Section */}
                                <div className="w-full border-t border-white/10 pt-8">
                                    <ForecastList forecast={data.forecast} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {citiesData.length === 0 && (
                <div className="text-center text-gray-400 mt-20 text-xl bg-white/5 p-10 rounded-3xl max-w-2xl mx-auto border border-white/10 border-dashed backdrop-blur-md">
                    <p>No cities added yet.</p>
                    <p className="mt-2 text-sm">Search for a city above to add it to your dashboard.</p>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
