import { useEffect, useState } from "react";
import { getLocation, getWeather } from "../api/weatherApi";

const cities = [
  "Bradford",
  "Lahore",
  "Melbourne"
];

export default function CityTicker() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const results = await Promise.all(
        cities.map(async city => {
          const location = await getLocation(city);

          const weather = await getWeather(
            location.latitude,
            location.longitude
          );

          return {
            city,
            temp: weather.current.temperature_2m
          };
        })
      );

      setData(results);
    }

    load();
  }, []);

  return (
    <div className="ticker">
      {data.map(city => (
        <div key={city.city}>
          {city.city}: {city.temp}°C
        </div>
      ))}
    </div>
  );
}