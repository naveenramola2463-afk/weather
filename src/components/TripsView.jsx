import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import "../css/TripsView.css";

const places = ["Moradabad", "Delhi", "Mumbai", "Bengaluru"];
function TripsView({ onPlaceSelect }) {
  const [tripData, setTripData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      const results = await Promise.all(
        places.map(async (city) => {
          try {
            const geoRes = await fetch(
              `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
                city
              )}&count=1`
            );
            const geoData = await geoRes.json();
            if (!geoData.results || geoData.results.length === 0) {
              return { city, temp: null };
            }
            const { latitude, longitude } = geoData.results[0];
            const weatherRes = await fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`
            );
            const weatherData = await weatherRes.json();
            return {
              city,
              temp: Math.round(weatherData.current.temperature_2m),
            };
          } catch {
            return { city, temp: null };
          }
        })
      );
      setTripData(results);
      setLoading(false);
    };

    fetchAll();
  }, []);

  return (
    <div className="trips-card glass-card">
      <p className="trips-title">Saved trips</p>
      <p className="trips-sub">Quick look at your saved spots</p>

      <div className="trips-list">
        {loading && <p className="trips-loading">Loading...</p>}
        {!loading &&
          tripData.map((item) => (
            <div
              key={item.city}
              className="trip-item"
              onClick={() => onPlaceSelect(item.city)}
            >
              <div className="trip-item-left">
                <MapPin size={16} />
                <span>{item.city}</span>
              </div>
              <span className="trip-temp">
                {item.temp !== null ? `${item.temp}°` : "N/A"}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}

export default TripsView;