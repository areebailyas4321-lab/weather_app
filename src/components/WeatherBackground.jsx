import React from 'react';
import { getWeatherBackgroundImage } from '../services/weatherApi';

const WeatherBackground = ({ weatherCondition }) => {
    const bgImage = getWeatherBackgroundImage(weatherCondition);
    const condition = weatherCondition?.toLowerCase() || 'clear';

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            {/* Base Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
                style={{ backgroundImage: `url(${bgImage})` }}
            >
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
            </div>

            {/* Weather Animations */}
            {condition.includes('rain') || condition.includes('drizzle') ? (
                <div className="absolute inset-0">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute bg-blue-200/50 w-0.5 h-6 animate-rain rounded-full"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `-${Math.random() * 20}%`,
                                animationDuration: `${0.5 + Math.random() * 0.5}s`,
                                animationDelay: `${Math.random() * 2}s`
                            }}
                        />
                    ))}
                </div>
            ) : null}

            {condition.includes('snow') ? (
                <div className="absolute inset-0">
                    {[...Array(30)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute bg-white/80 w-2 h-2 rounded-full animate-snow blur-[1px]"
                            style={{
                                left: `${Math.random() * 100}%`,
                                animationDuration: `${3 + Math.random() * 2}s`,
                                animationDelay: `${Math.random() * 5}s`
                            }}
                        />
                    ))}
                </div>
            ) : null}

            {condition.includes('cloud') || condition.includes('overcast') ? (
                <div className="absolute inset-0 top-10">
                    <div className="absolute top-20 left-[-200px] w-64 h-24 bg-white/10 rounded-full blur-3xl animate-cloud-slow"></div>
                    <div className="absolute top-40 left-[-400px] w-96 h-32 bg-white/5 rounded-full blur-3xl animate-cloud-slow" style={{ animationDuration: '80s' }}></div>
                </div>
            ) : null}

            {condition.includes('clear') ? (
                <div className="absolute top-10 right-10 w-24 h-24 bg-yellow-400 rounded-full blur-2xl animate-pulse-sun opacity-60"></div>
            ) : null}
        </div>
    );
};

export default WeatherBackground;
