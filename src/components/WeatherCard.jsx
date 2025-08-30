import React from "react";

export default function WeatherCard({ data }) {
  return (
    <div className="card">
      <h2>
        {data.city}, {data.country}
      </h2>
      <p>🌡 Temperature: {data.temp}°C</p>
      <p>💨 Wind Speed: {data.wind} km/h</p>
    </div>
  );
}
