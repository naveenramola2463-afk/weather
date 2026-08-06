import { Wind, Gauge, Navigation, Droplet } from "lucide-react";
import "../css/RadarView.css";

function RadarView({ weather }) {
  const data = weather || {
    windSpeed: 12,
    windDirection: 180,
    pressure: 1013,
    humidity: 62,
    rain: 0,
    rainChance: 20,
  };

  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const getDirectionLabel = (deg) => {
    const index = Math.round((deg % 360) / 45) % 8;
    return directions[index];
  };

  return (
    <div className="radar-card glass-card">
      <div className="radar-header">
        <p className="radar-title">Rain & wind radar</p>
        <p className="radar-sub">Live wind direction and pressure</p>
      </div>

      <div className="radar-body">
        <div className="compass-wrap">
          <div className="compass-circle">
            <div className="compass-ring" />
            <div className="compass-ring compass-ring-inner" />

            <span className="compass-label n">N</span>
            <span className="compass-label e">E</span>
            <span className="compass-label s">S</span>
            <span className="compass-label w">W</span>

            <div
              className="compass-needle"
              style={{ transform: `rotate(${data.windDirection || 0}deg)` }}
            >
              <Navigation size={26} strokeWidth={2.5} />
            </div>

            <div className="compass-center">
              <p className="compass-deg">{Math.round(data.windDirection || 0)}°</p>
              <p className="compass-dir">{getDirectionLabel(data.windDirection || 0)}</p>
            </div>
          </div>
          <p className="compass-caption">Wind direction</p>
        </div>

        <div className="radar-stats">
          <div className="radar-stat-card">
            <div className="condition-icon-wrap wind-icon"><Wind size={18} /></div>
            <div>
              <p className="condition-label">Wind speed</p>
              <p className="condition-value">{data.windSpeed} km/h</p>
            </div>
          </div>

          <div className="radar-stat-card">
            <div className="condition-icon-wrap pressure-icon"><Gauge size={18} /></div>
            <div>
              <p className="condition-label">Pressure</p>
              <p className="condition-value">{data.pressure} hPa</p>
            </div>
          </div>

          <div className="radar-stat-card">
            <div className="condition-icon-wrap humidity-icon">💧</div>
            <div>
              <p className="condition-label">Humidity</p>
              <p className="condition-value">{data.humidity}%</p>
            </div>
          </div>

          <div className="radar-stat-card">
            <div className="condition-icon-wrap rain-icon"><Droplet size={18} /></div>
            <div>
              <p className="condition-label">Rain (now)</p>
              <p className="condition-value">
                {data.rain != null ? `${data.rain} mm` : "0 mm"}
                {data.rainChance != null && (
                  <span className="rain-chance"> · {data.rainChance}% chance</span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RadarView;