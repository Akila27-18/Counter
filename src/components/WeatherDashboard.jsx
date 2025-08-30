// src/WeatherDashboard.jsx
import React from "react";
import WeatherCard from "./WeatherCard";

const WeatherDashboard = () => {
  // Sample weather data for multiple cities
  const cities = [
    { city: "New York", temperature: 35, condition: "Cloudy" },
    { city: "Los Angeles", temperature: 25, condition: "Sunny" },
    { city: "Chicago", temperature: 20, condition: "Rainy" },
    { city: "Miami", temperature: 32 }, // No condition, will use default "Sunny"
    { city: "Seattle", temperature: 18, condition: "Cloudy" },
  ];

  return (
    <div className="weather-dashboard">
      <h1>Weather Forecast</h1>
      {cities.map((cityData, index) => (
        <WeatherCard
          key={index}
          city={cityData.city}
          temperature={cityData.temperature}
          condition={cityData.condition}
        />
      ))}
    </div>
  );
};

export default WeatherDashboard;
