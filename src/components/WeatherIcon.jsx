import "../css/WeatherIcon.css";

function WeatherIcon({ condition = "Clear" }) {
  const cond = condition.toLowerCase();

  const isRain = cond.includes("rain") || cond.includes("drizzle");
  const isThunder = cond.includes("thunder");
  const isSnow = cond.includes("snow");
  const isCloudy = cond.includes("cloud") || cond.includes("overcast");
  const isClear = cond.includes("clear") || cond.includes("sunny");

  return (
    <div className="weather-icon-wrap">
      {isClear && (
        <div className="sun-scene">
          <div className="sun-core" />
          <div className="sun-rays">
            {[...Array(8)].map((_, i) => (
              <span key={i} style={{ transform: `rotate(${i * 45}deg)` }} />
            ))}
          </div>
        </div>
      )}

      {(isCloudy || isRain || isThunder || isSnow) && (
        <div className="cloud-scene">
          {isClear || (!isRain && !isThunder && !isSnow) ? null : (
            <div className="mini-sun" />
          )}
          <svg viewBox="0 0 100 60" className="cloud-svg">
            <ellipse cx="35" cy="35" rx="22" ry="16" fill="currentColor" />
            <ellipse cx="55" cy="28" rx="26" ry="20" fill="currentColor" />
            <ellipse cx="75" cy="38" rx="18" ry="14" fill="currentColor" />
          </svg>

          {isRain && (
            <div className="rain-drops">
              {[...Array(6)].map((_, i) => (
                <span key={i} className={`drop drop-${i}`} />
              ))}
            </div>
          )}

          {isThunder && <div className="bolt">⚡</div>}

          {isSnow && (
            <div className="snow-flakes">
              {[...Array(6)].map((_, i) => (
                <span key={i} className={`flake flake-${i}`}>
                  ❄
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default WeatherIcon;