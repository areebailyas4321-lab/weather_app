import React from 'react';
import { getDayName } from '../utils/dateFormatter';
import { motion } from 'framer-motion';

const ForecastList = ({ forecast }) => {
    if (!forecast || forecast.length === 0) return null;

    return (
        <div className="w-full mt-8">
            <h3 className="text-xl font-bold text-white mb-4 text-left drop-shadow-md">5-Day Forecast</h3>
            <div className="flex flex-wrap justify-between gap-4">
                {forecast.map((day, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex-1 min-w-[100px] bg-white/20 backdrop-blur-md rounded-2xl p-4 flex flex-col items-center justify-between border border-white/10 hover:bg-white/30 transition shadow-lg"
                    >
                        <span className="text-cyan-100 font-semibold">{getDayName(day.dt_txt)}</span>
                        <img
                            src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                            alt={day.weather[0].main}
                            className="w-12 h-12 drop-shadow-sm"
                        />
                        <span className="text-white font-bold text-lg">{Math.round(day.main.temp)}°</span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ForecastList;
