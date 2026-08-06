import logo from "../assets/skyform-logo.svg";
import { Cloud, Radar, Route, Star, Menu, X } from "lucide-react";
import { useState } from "react";
import "../css/Sidebar.css";

const initialPlaces = [
  { name: "Moradabad" },
  { name: "Delhi" },
  { name: "Mumbai" },
  { name: "Bengaluru" },
];

const navItems = [
  { key: "overview", label: "Overview", icon: Cloud },
  { key: "radar", label: "Radar", icon: Radar },
  { key: "trips", label: "Trips", icon: Route },
];

function Sidebar({ onPlaceSelect, activeView, setActiveView }) {
  const [activePlace, setActivePlace] = useState("Aster Coast");
  const [isOpen, setIsOpen] = useState(false);

  const handlePlaceClick = (placeName) => {
    setActivePlace(placeName);
    setIsOpen(false);
    if (onPlaceSelect) onPlaceSelect(placeName);
  };

  return (
    <>
      <button className="sidebar-toggle-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isOpen && (
        <div className="sidebar-backdrop" onClick={() => setIsOpen(false)} />
      )}

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <img src={logo} alt="SkyForm logo" className="logo-img" />
          <div>
            <p className="logo-title">SkyForm</p>
            <p className="logo-sub">Weather app</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              className={`nav-item ${activeView === key ? "active" : ""}`}
              onClick={() => {
                setActiveView(key);
                setIsOpen(false);
              }}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-section">
          <p className="section-label">Saved spots</p>
          <ul className="saved-list">
            {initialPlaces.map((place) => (
              <li
                key={place.name}
                className={`saved-item ${
                  activePlace === place.name ? "active" : ""
                }`}
                onClick={() => handlePlaceClick(place.name)}
              >
                <Star size={14} fill={activePlace === place.name ? "currentColor" : "none"} />
                <span>{place.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;