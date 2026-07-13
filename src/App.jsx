import { useState } from "react";
import Hero from "./components/Hero";
import Forecast from "./components/Forecast";
import RecentPlaces from "./components/RecentPlaces";
import WeatherChart from "./components/WeatherChart";
import "./css/App.css"; // Sahi path: css folder ke andar

function App() {
  const [weather, setWeather] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [showGraph, setShowGraph] = useState(false);
  const [cityName, setCityName] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <div className="app-container">
      <Hero 
        weather={weather} 
        setWeather={(data) => { setWeather(data); setCityName(data.name); }} 
        setLoading={setLoading} 
        setCityName={setCityName}
        showGraph={showGraph} 
        setShowGraph={setShowGraph} 
      />

      {/* Graph Section */}
      {showGraph && forecastData && (
        <div className="chart-wrapper">
          <WeatherChart forecastData={forecastData.list ? forecastData.list.slice(0, 8) : []} />
        </div>
      )}

      <Forecast forecastData={forecastData} cityName={cityName} />
      <RecentPlaces />
    </div>
  );
}

export default App;