interface Props {
  weather: any;
}

export default function WeatherCard({
  weather
}: Props) {
  if (!weather) return null;

  return (
    <div className="card">
      <h2>{weather.city}</h2>

      <div>
        {weather.current.temperature_2m}°C
      </div>

      <div>
        Wind:
        {weather.current.wind_speed_10m} km/h
      </div>

      <div>
        Humidity:
        {weather.current.relative_humidity_2m}%
      </div>
    </div>
  );
}