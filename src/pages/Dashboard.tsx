import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

interface CityWeather {
  city: string;
  temperature: number;
  windSpeed: number;
}

interface SearchResult {
  city: string;
  country: string;
  temperature: number;
  windSpeed: number;
  humidity: number;
  weatherCode: number;
  elevation: number;
  timezone: string;
}

const getWeatherIcon = (code: number) => {
  if (code === 0) return "☀️";
  if ([1, 2, 3].includes(code)) return "⛅";
  if ([45, 48].includes(code)) return "🌫️";
  if ([51, 53, 55, 61, 63, 65].includes(code)) return "🌧️";
  if ([71, 73, 75].includes(code)) return "❄️";
  if ([95, 96, 99].includes(code)) return "⛈️";

  return "🌍";
};

export default function Dashboard() {
  const [cities, setCities] = useState<CityWeather[]>([]);

  const [searchText, setSearchText] = useState("");
  const [result, setResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadHeaderWeather();
  }, []);

  const loadHeaderWeather = async () => {
    const locations = [
      { city: "Bradford", lat: 53.7939, lon: -1.7521 },
      { city: "Lahore", lat: 31.5204, lon: 74.3587 },
      { city: "Melbourne", lat: -37.8136, lon: 144.9631 },
    ];

    const results = await Promise.all(
      locations.map(async (location) => {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current=temperature_2m,wind_speed_10m`
        );

        const data = await response.json();

        return {
          city: location.city,
          temperature: data.current.temperature_2m,
          windSpeed: data.current.wind_speed_10m,
        };
      })
    );

    setCities(results);
  };

  const searchCity = async () => {
    if (!searchText.trim()) return;

    try {
      setLoading(true);

      // STEP 1: Geocoding API
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          searchText
        )}&count=1`
      );

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        alert("City not found");
        return;
      }

      const location = geoData.results[0];

      // STEP 2: Weather API
      const weatherResponse = await fetch(
         `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code`
);

      const weatherData = await weatherResponse.json();

      setResult({
        city: location.name,
        country: location.country,
        temperature: weatherData.current.temperature_2m,
        windSpeed: weatherData.current.wind_speed_10m,
        humidity: weatherData.current.relative_humidity_2m,
        weatherCode: weatherData.current.weather_code,
        elevation: location.elevation ?? 0,
        timezone: location.timezone,
      });
    } catch (err) {
      console.error(err);
      alert("Failed to retrieve weather");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Top Weather Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          backgroundColor: "#1e293b",
          color: "white",
          padding: "1rem",
          fontWeight: "bold",
        }}
      >
        {cities.map((city) => (
          <div key={city.city}>
            {city.city}: {city.temperature}°C
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "2rem",
        }}
      >
        <h1>Weather Dashboard</h1>

        <div
          style={{
            display: "flex",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search for a city..."
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                searchCity();
                }
              }}    
            style={{
              flex: 1,
              padding: "12px",
            }}
          />

          <button
            onClick={searchCity}
            style={{
              padding: "12px 20px",
              cursor: "pointer",
            }}
          >
            Search
          </button>
        </div>

        {loading && <p>Loading weather...</p>}

        {result && (
          <div
            style={{
             backgroundColor: "white",
            padding: "2rem",
             borderRadius: "10px",
             boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
           }}
          >
           <h2>
           {getWeatherIcon(result.weatherCode)}{" "}
             {result.city}, {result.country}
                </h2>

                <p>🌡 Temperature: {result.temperature}°C</p>

                <p>💨 Wind Speed: {result.windSpeed} km/h</p>

                <p>💧 Humidity: {result.humidity}%</p>

                <p>🏔 Elevation: {result.elevation} m</p>

                <p>🌍 Timezone: {result.timezone}</p>
            </div>
        )}


        <div style={{ marginTop: "2rem" }}>
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}