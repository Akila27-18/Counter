
import React from "react";

// Default props for WeatherCard component
const WeatherCard = ({ city, temperature, condition = "Sunny" }) => {
  // Conditional rendering for temperature
  const temperatureStatus =
    temperature > 30 ? "Hot Day 🌞" : "Cool Day ❄️";

  return (
    <div className="weather-card">
      <h3>{city}</h3>
      <p>{temperature}°C</p>
      <p>{temperatureStatus}</p>
      <p>{condition}</p>
    </div>
  );
};

export default WeatherCard;
