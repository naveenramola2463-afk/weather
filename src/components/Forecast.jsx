import "./../css/Forecast.css";

const Forecast = ({ forecastData, cityName }) => {
  // Agar data nahi hai, toh kuch display na karein
  if (!forecastData || !forecastData.list) return null;

  return (
    <div className="forecast-container">
      <h3 style={{ color: 'white', textAlign: 'center', marginBottom: '20px' }}>
        Forecast for {cityName}
      </h3>
      
      <div className="forecast-list">
        {forecastData.list.slice(0, 5).map((item, index) => (
          <div key={index} className="forecast-card">
            <p className="time">{item.dt_txt.slice(11, 16)}</p>
            <img 
              src={`https://bmcdn.nl/assets/weather-icons/v3.0/fill/svg/${item.weather[0].icon}.svg`} 
              alt="weather-icon" 
            />
            <p className="temp">{Math.round(item.main.temp)}°C</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;