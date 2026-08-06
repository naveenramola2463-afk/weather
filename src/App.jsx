import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import ConditionsCard from "./components/ConditionsCard";
import WeatherChart from "./components/WeatherChart";
import RadarView from "./components/RadarView";
import TripsView from "./components/TripsView";
import DinoGame from "./components/DinoGame";
import "./css/App.css";

const weatherCodeMap = {
  0: "Clear sky",
  1: "Mostly clear",
  2: "Partly sunny",
  3: "Overcast",
  45: "Foggy",
  48: "Foggy",
  51: "Light drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Light snow",
  80: "Rain showers",
  95: "Thunderstorm",
};

function App() {
  const [weather, setWeather] = useState(null);
  const [hourlyData, setHourlyData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState("overview");
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleSearch = async (cityName) => {
    if (!cityName.trim()) return;
    setLoading(true);
    setError("");

    const stateToCity = {
      goa: "Panaji",
      kerala: "Thiruvananthapuram",
      punjab: "Chandigarh",
    };

    const normalizedInput = cityName.trim().toLowerCase();
    const searchTerm = stateToCity[normalizedInput] || cityName;

    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          searchTerm
        )}&count=10`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError("City not found. Try another name.");
        setLoading(false);
        return;
      }

      const query = searchTerm.trim().toLowerCase();

      let bestMatch = geoData.results.find(
        (r) => r.name.toLowerCase() === query && r.country_code === "IN"
      );

      if (!bestMatch) {
        bestMatch = geoData.results.find((r) => r.country_code === "IN");
      }

      if (!bestMatch) {
        const exactMatches = geoData.results.filter(
          (r) => r.name.toLowerCase() === query
        );
        if (exactMatches.length > 0) {
          bestMatch = exactMatches.sort(
            (a, b) => (b.population || 0) - (a.population || 0)
          )[0];
        }
      }

      if (!bestMatch) {
        bestMatch = geoData.results[0];
      }

      const { latitude, longitude, name, country } = bestMatch;

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,precipitation&hourly=temperature_2m,precipitation_probability,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        city: name,
        country,
        temp: Math.round(weatherData.current.temperature_2m),
        condition:
          weatherCodeMap[weatherData.current.weather_code] || "Clear",
        high: Math.round(weatherData.daily.temperature_2m_max[0]),
        low: Math.round(weatherData.daily.temperature_2m_min[0]),
        humidity: weatherData.current.relative_humidity_2m,
        wind: `${Math.round(weatherData.current.wind_speed_10m)} km/h`,
        windSpeed: weatherData.current.wind_speed_10m,
        windDirection: weatherData.current.wind_direction_10m,
        pressure: Math.round(weatherData.current.surface_pressure),
        rain: weatherData.current.precipitation,
        rainChance: weatherData.daily.precipitation_probability_max[0],
        visibility: "10 km",
      });

      const now = new Date();
      const currentHourIndex = weatherData.hourly.time.findIndex((t) => {
        const hourDate = new Date(t);
        return (
          hourDate.getFullYear() === now.getFullYear() &&
          hourDate.getMonth() === now.getMonth() &&
          hourDate.getDate() === now.getDate() &&
          hourDate.getHours() === now.getHours()
        );
      });

      const startIndex = currentHourIndex >= 0 ? currentHourIndex : 0;
      const nextHours = weatherData.hourly.time
        .slice(startIndex, startIndex + 6)
        .map((t, i) => {
          const hourDate = new Date(t);
          let hour = hourDate.getHours();
          const ampm = hour >= 12 ? "pm" : "am";
          hour = hour % 12;
          if (hour === 0) hour = 12;
          return {
            time: `${hour}${ampm}`,
            temp: Math.round(weatherData.hourly.temperature_2m[startIndex + i]),
            rain: weatherData.hourly.precipitation_probability[startIndex + i],
            wind: Math.round(weatherData.hourly.wind_speed_10m[startIndex + i]),
          };
        });

      setHourlyData(nextHours);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch("Dehradun");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="dashboard">
      <Sidebar
        onPlaceSelect={handleSearch}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      <main className="dashboard-main">
        <div className="dashboard-top">
          <Hero
            weather={weather}
            onSearch={handleSearch}
            loading={loading}
            error={error}
            theme={theme}
            toggleTheme={toggleTheme}
          />
          <ConditionsCard conditions={weather} />
        </div>

        <div className="dashboard-middle">
          {activeView === "overview" && (
            <>
              <WeatherChart data={hourlyData} />
              <DinoGame />
            </>
          )}
          {activeView === "radar" && <RadarView weather={weather} />}
          {activeView === "trips" && <TripsView onPlaceSelect={handleSearch} />}
        </div>
      </main>
    </div>
  );
}

export default App;