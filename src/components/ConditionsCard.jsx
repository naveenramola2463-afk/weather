import { Droplets, Wind, Eye, Gauge } from "lucide-react";
import "../css/ConditionsCard.css";

function ConditionsCard({ conditions }) {
  const data = conditions || {
    status: "Stable",
    humidity: 62,
    wind: "12 km/h",
    visibility: "18 km",
    comfort: "Comfort level",
  };

  return (
    <div className="conditions-card glass-card">
      <div className="conditions-header">
        <p className="conditions-title">Conditions</p>
        <span className="status-pill">{data.status}</span>
      </div>

      <div className="condition-row">
        <div className="condition-icon-wrap">
          <Droplets size={16} />
        </div>
        <div className="condition-info">
          <p className="condition-label">Humidity</p>
          <p className="condition-value">{data.humidity}%</p>
        </div>
        <div className="condition-bar">
          <div
            className="condition-bar-fill"
            style={{ width: `${data.humidity}%` }}
          />
        </div>
      </div>

      <div className="condition-row">
        <div className="condition-icon-wrap">
          <Wind size={16} />
        </div>
        <div className="condition-info">
          <p className="condition-label">Wind</p>
          <p className="condition-value">{data.wind}</p>
        </div>
      </div>

      <div className="condition-row">
        <div className="condition-icon-wrap">
          <Eye size={16} />
        </div>
        <div className="condition-info">
          <p className="condition-label">Visibility</p>
          <p className="condition-value">{data.visibility}</p>
        </div>
      </div>

      <div className="condition-row">
        <div className="condition-icon-wrap">
          <Gauge size={16} />
        </div>
        <div className="condition-info">
          <p className="condition-label">Comfort level</p>
          <p className="condition-value">Good</p>
        </div>
      </div>
    </div>
  );
}

export default ConditionsCard;