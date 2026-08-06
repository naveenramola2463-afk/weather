import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import "../css/WeatherChart.css";

const hourlyData = [
  { time: "6am", temp: 18, rain: 0, wind: 6 },
  { time: "9am", temp: 20, rain: 0, wind: 8 },
  { time: "12pm", temp: 23, rain: 10, wind: 12 },
  { time: "3pm", temp: 24, rain: 20, wind: 14 },
  { time: "6pm", temp: 22, rain: 40, wind: 10 },
  { time: "9pm", temp: 19, rain: 5, wind: 7 },
];

const tabs = [
  { key: "temp", label: "Temp", color: "#38bdf8", unit: "°" },
  { key: "rain", label: "Rain", color: "#60a5fa", unit: "%" },
  { key: "wind", label: "Wind", color: "#facc15", unit: " km/h" },
];

function WeatherChart({ data }) {
  const [activeTab, setActiveTab] = useState("temp");
  const [tickColor, setTickColor] = useState("#8b93b0");
  const chartData = data || hourlyData;
  const activeConfig = tabs.find((t) => t.key === activeTab);

  useEffect(() => {
    const updateColor = () => {
      const isDark = document.documentElement.getAttribute("data-theme") !== "light";
      setTickColor(isDark ? "rgba(255,255,255,0.5)" : "rgba(10,14,39,0.6)");
    };
    updateColor();

    const observer = new MutationObserver(updateColor);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  // Calculate dynamic Y-axis range so the curve isn't flat
  const values = chartData.map((d) => d[activeTab]);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const padding = Math.max((maxVal - minVal) * 0.3, 2);
  const yDomain = [
    Math.max(0, Math.floor(minVal - padding)),
    Math.ceil(maxVal + padding),
  ];

  return (
    <div className="weather-chart-card glass-card">
      <div className="chart-header">
        <div>
          <p className="chart-title">Hourly trend</p>
          <p className="chart-sub">Morning to evening outlook</p>
        </div>

        <div className="chart-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`chart-tab ${activeTab === tab.key ? "active" : ""}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-body">
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={chartData}>
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: tickColor, fontSize: 11 }}
            />
            <YAxis domain={yDomain} hide />
            <Tooltip
              contentStyle={{
                background: "#0f1642",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 8,
                fontSize: 12,
              }}
              formatter={(value) => [`${value}${activeConfig.unit}`, activeConfig.label]}
            />
            <Line
              key={activeTab}
              type="monotone"
              dataKey={activeTab}
              stroke={activeConfig.color}
              strokeWidth={2.5}
              dot={{ r: 4, fill: activeConfig.color }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default WeatherChart;