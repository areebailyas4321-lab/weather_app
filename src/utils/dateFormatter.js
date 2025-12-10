export const formatDateTime = (timezoneOffset) => {
    // Current time in UTC
    const now = new Date();
    // Adjust to local time of the city using timezone offset (in seconds)
    // Note: This gives the local time at the location
    // timezoneOffset is shift in seconds from UTC
    
    // We get UTC time in ms, add offset in ms
    const localTimeMs = now.getTime() + (now.getTimezoneOffset() * 60000) + (timezoneOffset * 1000);
    const localDate = new Date(localTimeMs);

    const optionsDay = { weekday: 'long' };
    const optionsDate = { year: 'numeric', month: 'long', day: 'numeric' };
    const optionsTime = { hour: '2-digit', minute: '2-digit', hour12: true };

    return {
        day: localDate.toLocaleDateString('en-US', optionsDay),
        date: localDate.toLocaleDateString('en-US', optionsDate),
        time: localDate.toLocaleTimeString('en-US', optionsTime)
    };
};

export const getDayName = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
};
