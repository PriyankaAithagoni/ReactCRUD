import { useState } from "react";
import "./index.css";

let SearchWeather = () => {
  let [weather, setWeather] = useState({});
  let [change, setChange] = useState("");

  let api = {
    key: "fa0e1e9f6e1650cff8e138e67d0f85e4",
    url: "https://api.openweathermap.org/data/2.5/weather",
  };

  function getWeather() {
    fetch(`${api.url}?q=${change}&appid=${api.key}&units=metric`)
      .then((res) => res.json())
      .then((data) => setWeather(data))
      .catch((err) => console.log("Error:", err));
  }

  // Determine background based on weather
  const bgClass = weather.weather
    ? weather.weather[0].main.toLowerCase().includes("cloud")
      ? "cloudy-bg"
      : weather.weather[0].main.toLowerCase().includes("rain")
      ? "rainy-bg"
      : weather.weather[0].main.toLowerCase().includes("sun") ||
        weather.weather[0].main.toLowerCase().includes("clear")
      ? "sunny-bg"
      : "default-bg"
    : "default-bg";

  return (
    <div className={`app ${bgClass}`}>
      <div className="weather-container">
        <h1>🌤️ Search Weather</h1>

        <div>
          <input
            type="text"
            placeholder="Enter city"
            onChange={(e) => setChange(e.target.value)}
          />
          <button onClick={getWeather}>Search</button>
        </div>

        {weather && weather.main ? (
          <div>
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>
            <p>
              <strong>Temperature:</strong> {weather.main.temp} <sup>°</sup>C
            </p>
            <p>
              <strong>Humidity:</strong> {weather.main.humidity}%
            </p>
            <p>
              <strong>Condition:</strong> {weather.weather[0].description}
            </p>
            <p>
              <strong>Wind Speed:</strong> {weather.wind.speed} m/s
            </p>
          </div>
        ) : (
          weather && <p className="error">City not found</p>
        )}
      </div>
    </div>
  );
};

export default SearchWeather;















