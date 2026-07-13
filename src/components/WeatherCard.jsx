import "../css/WeatherCard.css";

function WeatherCard({ weather }) {
  return (
    <div className="card">
      <h2>📍 {weather.name}, {weather.sys.country}</h2>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt="Weather Icon"
      />

      <h1>{Math.round(weather.main.temp)}°C</h1>

      <h3>{weather.weather[0].main}</h3>

      <p>📝 {weather.weather[0].description}</p>
      <p>🤗 Feels Like: {weather.main.feels_like}°C</p>
      <p>🌡 Min Temp: {weather.main.temp_min}°C</p>
      <p>🔥 Max Temp: {weather.main.temp_max}°C</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
      <p>🌍 Pressure: {weather.main.pressure} hPa</p>
      <p>☁ Clouds: {weather.clouds.all}%</p>
      <p>💨 Wind Speed: {weather.wind.speed} m/s</p>
    </div>
  );
}

export default WeatherCard;