

import WeatherIcon from "./WeatherIcon";

import { useState } from "react";
import { Search, MapPin, Bell, Settings, Sun, Moon, X } from "lucide-react";
import "../css/Hero.css";
import logo from "../assets/skyform-logo.svg";

function Hero({ weather, onSearch, loading, error, theme, toggleTheme }) {
  const [query, setQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const fallback = {
    city: "Aster Coast",
    country: "North Pacific",
    temp: 24,
    condition: "Partly sunny",
    high: 27,
    low: 18,
    date: "Tuesday · 10:26",
  };

  const data = weather || fallback;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <div className="hero-wrapper">
      <div className="hero-topbar">
        <div className="topbar-title">
          <h1>Weather App</h1>
          <p>{fallback.date} · Live conditions</p>
        </div>

        <div className="topbar-row">
          <form className="topbar-search glass-card" onSubmit={handleSubmit}>
            <Search size={16} />
            <input
              type="text"
              placeholder="Search city or airport"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="search-btn" disabled={loading}>
              {loading ? "..." : "Search"}
            </button>
          </form>

          <div className="topbar-actions">
            <span className="live-badge">
              <span className="live-dot" /> Live
            </span>

            <button className="icon-btn" type="button" onClick={toggleTheme}>
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <div className="dropdown-wrap">
              <button
                className="icon-btn"
                type="button"
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowSettings(false);
                }}
              >
                <Bell size={16} />
              </button>

              {showNotifications && (
                <div className="dropdown-panel glass-card">
                  <div className="dropdown-header">
                    <p>Notifications</p>
                    <X size={14} onClick={() => setShowNotifications(false)} />
                  </div>
                  <div className="dropdown-item">
                    <p className="dropdown-item-title">Rain expected</p>
                    <p className="dropdown-item-sub">Light rain likely this evening</p>
                  </div>
                  <div className="dropdown-item">
                    <p className="dropdown-item-title">High UV index</p>
                    <p className="dropdown-item-sub">Wear sunscreen between 11am-3pm</p>
                  </div>
                </div>
              )}
            </div>

            <div className="dropdown-wrap">
              <button
                className="icon-btn"
                type="button"
                onClick={() => {
                  setShowSettings(!showSettings);
                  setShowNotifications(false);
                }}
              >
                <Settings size={16} />
              </button>

              {showSettings && (
                <div className="dropdown-panel glass-card">
                  <div className="dropdown-header">
                    <p>Settings</p>
                    <X size={14} onClick={() => setShowSettings(false)} />
                  </div>
                  <div className="settings-row">
                    <span>Theme</span>
                    <button className="theme-mini-btn" onClick={toggleTheme}>
                      {theme === "dark" ? "Dark" : "Light"}
                    </button>
                  </div>
                  <div className="settings-row">
                    <span>Units</span>
                    <span className="settings-value">°C</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {error && <p className="hero-error">{error}</p>}

      <div className="hero-card glass-card">
        <div className="hero-card-header">
          <span className="pin">
            <MapPin size={14} /> {data.country || "North Pacific"}
          </span>
        </div>

        <div className="hero-card-main">
          <div>
            <p className="hero-city">{data.city}</p>
            <h2 className="hero-temp">{loading ? "..." : `${data.temp}°`}</h2>
            <p className="hero-condition">{data.condition}</p>
            <p className="hero-hilo">H:{data.high}° L:{data.low}°</p>
          </div>

          <div className="hero-illustration">
              <WeatherIcon condition={data.condition} />
  <WeatherIcon condition={data.condition} />

          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;