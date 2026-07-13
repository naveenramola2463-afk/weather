import { useState } from "react";
import axios from "axios";
import "../css/SearchBox.css";

function SearchBox({ setWeather, setLoading }) {
  const [city, setCity] = useState("");

  const API_KEY = import.meta.env.VITE_API_KEY;

  const searchWeather = async () => {
    if (!city) {
      alert("Please enter a city name");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(response.data);
    } catch (error) {
      console.log(error);
      alert("City not found or API error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="🔍 Enter City..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            searchWeather();
          }
        }}
      />

      <button onClick={searchWeather}>Search</button>
    </div>
  );
}

export default SearchBox;