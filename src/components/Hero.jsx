import "./../css/Hero.css";
import SearchBox from "./SearchBox";

const Hero = ({ weather, setWeather, setLoading, setCityName }) => {
  return (
    <div className="hero-container">
      {/* Brand Header */}
      <div className="brand-header">
        <p className="weather-report-label">Weather Report</p>
        <span className="brand-logo">Neev</span>
      </div>
      
      <div className="hero-search">
        <SearchBox 
          setWeather={(data) => { setWeather(data); setCityName(data.name); }} 
          setLoading={setLoading} 
        />
      </div>

      {weather && (
        <div className="weather-display">
          <h1>{Math.round(weather.main.temp)}°C</h1>
          <p className="weather-desc">{weather.weather[0].description}</p>

          <div className="weather-extra">
            <div className="extra-box">
              <span>Wind</span>
              <p>{weather.wind.speed} km/h</p>
            </div>
            <div className="extra-box">
              <span>Humidity</span>
              <p>{weather.main.humidity}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;