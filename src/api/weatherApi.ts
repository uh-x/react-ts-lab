const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

export async function getLocation(city: string) {
  const response = await fetch(
    `${GEO_URL}?name=${city}&count=1`
  );

  const data = await response.json();

  return data.results?.[0];
}

export async function getWeather(
  lat: number,
  lon: number
) {
  const response = await fetch(
    `${WEATHER_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`
  );

  return response.json();
}