import axios from 'axios';

const API_KEY = 'bd5e378503939ddaee76f12ad7a97608'; // Ideally use import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const getWeather = async (city) => {
    try {
        const response = await axios.get(`${BASE_URL}/weather`, {
            params: {
                q: city,
                appid: API_KEY,
                units: 'metric',
            },
        });
        return response.data;
    } catch (error) {
        if (error.response && error.response.status === 404) {
            throw new Error("City not found");
        }
        throw error;
    }
};

export const getForecast = async (city) => {
    try {
        const response = await axios.get(`${BASE_URL}/forecast`, {
            params: {
                q: city,
                appid: API_KEY,
                units: 'metric',
            },
        });

        // Filter to get one reading per day (e.g., around noon 12:00:00)
        // The API returns data every 3 hours. 
        const dailyData = response.data.list.filter(reading => reading.dt_txt.includes("12:00:00"));

        // If we don't get 5 days (e.g. current time is past noon), take the first reading of each subsequent day
        // For simplicity in this demo, the filter is usually "good enough" or we can just take every 8th item

        return dailyData.slice(0, 5); // Return next 5 days
    } catch (error) {
        console.error("Error fetching forecast:", error);
        throw error;
    }
};

export const getWeatherBackgroundImage = (weatherMain) => {
    // High quality Unsplash images
    switch (weatherMain?.toLowerCase()) {
        case 'clear':
            return 'https://images.unsplash.com/photo-1601297183305-6df142704ea2?q=80&w=1974&auto=format&fit=crop'; // Sunny/Clear
        case 'clouds':
            return 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=1951&auto=format&fit=crop'; // Cloudy
        case 'rain':
        case 'drizzle':
            return 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=2070&auto=format&fit=crop'; // Rain
        case 'thunderstorm':
            return 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?q=80&w=2071&auto=format&fit=crop'; // Thunder
        case 'snow':
            return 'https://images.unsplash.com/photo-1478265409131-1f65c88f965c?q=80&w=2070&auto=format&fit=crop'; // Snow
        case 'mist':
            return 'https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?q=80&w=1930&auto=format&fit=crop'; // Mist - Light & Airy
        case 'haze':
            return 'https://images.unsplash.com/photo-1532178910-7815d6919875?q=80&w=1935&auto=format&fit=crop'; // Haze - Dry/Sun filtered
        case 'fog':
            return 'https://images.unsplash.com/photo-1487621167305-5d248087c724?q=80&w=1932&auto=format&fit=crop'; // Fog - Dense & Moody
        case 'smoke':
            return 'https://images.unsplash.com/photo-1623846618414-25080b064380?q=80&w=1974&auto=format&fit=crop'; // Smoke
        case 'dust':
        case 'sand':
            return 'https://images.unsplash.com/photo-1545134969-8debd725b007?q=80&w=1974&auto=format&fit=crop'; // Dust/Sand
        case 'ash':
            return 'https://images.unsplash.com/photo-1510672580665-27a3c3937190?q=80&w=1956&auto=format&fit=crop'; // Ash/Volcanic
        case 'squall':
        case 'tornado':
            return 'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?q=80&w=1974&auto=format&fit=crop'; // Stormy/Windy
        default:
            return 'https://images.unsplash.com/photo-1558486012-817176f84c6d?q=80&w=1940&auto=format&fit=crop'; // Default sunny/nice
    }
};
