import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { getWeather } from '../services/weatherApi';
import { FaSearch } from 'react-icons/fa';
import L from 'leaflet';

// Fix Leaflet marker icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
});

L.Marker.prototype.options.icon = DefaultIcon;


const MapUpdater = ({ coords }) => {
    const map = useMap();
    useEffect(() => {
        map.flyTo(coords, 10);
    }, [coords, map]);
    return null;
};

const MapPage = () => {
    const [city, setCity] = useState('');
    const [coords, setCoords] = useState([33.7715, 72.7511]); // Default Wah Cantt
    const [weatherData, setWeatherData] = useState(null);
    const [error, setError] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!city) return;
        try {
            const data = await getWeather(city);
            setCoords([data.coord.lat, data.coord.lon]);
            setWeatherData(data);
            setError('');
            // setCity(''); // Keep text for reference
        } catch (err) {
            setError('City not found');
        }
    };

    useEffect(() => {
        // Initial load for Wah Cantt if no data
        if (!weatherData) {
            getWeather('Wah Cantt').then(data => {
                setWeatherData(data);
                setCoords([data.coord.lat, data.coord.lon]);
            }).catch(() => { });
        }
    }, []);

    return (
        <div className="h-[calc(100vh-6rem)] flex flex-col p-4">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex gap-4 mb-6 relative z-10 w-full max-w-md mx-auto">
                <div className="relative w-full">
                    <input
                        type="text"
                        placeholder="Search City for Map..."
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-full py-3 px-6 pl-12 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 shadow-xl"
                    />
                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-300" />
                </div>
                <button type="submit" className="bg-green-600 hover:bg-green-500 text-white px-6 rounded-full shadow-lg transition font-bold">
                    Go
                </button>
            </form>
            {error && <p className="text-red-400 text-center mb-4 font-bold">{error}</p>}

            {/* Map Container */}
            <div className="flex-1 w-full rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl relative bg-gray-800">
                <MapContainer center={coords} zoom={10} style={{ height: '100%', width: '100%', minHeight: '400px' }}>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <MapUpdater coords={coords} />
                    {weatherData && (
                        <Marker position={[weatherData.coord.lat, weatherData.coord.lon]}>
                            <Popup className="custom-popup">
                                <div className="text-center p-2">
                                    <h3 className="font-bold text-lg text-gray-800">{weatherData.name}</h3>
                                    <p className="text-sm capitalize text-gray-600">{weatherData.weather[0].description}</p>
                                    <p className="text-2xl font-bold text-gray-900">{Math.round(weatherData.main.temp)}°C</p>
                                </div>
                            </Popup>
                        </Marker>
                    )}
                </MapContainer>
            </div>
        </div>
    );
};

export default MapPage;
