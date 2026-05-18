import axios from "axios";

export async function getWeatherByCity(city: string) {
  // Primeiro, buscar coordenadas da cidade via API de geocoding do Open-Meteo
  const geoRes = await axios.get("https://geocoding-api.open-meteo.com/v1/search", {
    params: { name: city, count: 1 }
  });

  if (!geoRes.data.results || geoRes.data.results.length === 0) {
    throw new Error("Cidade não encontrada");
  }

  const { latitude, longitude } = geoRes.data.results[0];

  // Agora buscar dados de clima
  const weatherRes = await axios.get("https://api.open-meteo.com/v1/forecast", {
    params: {
      latitude,
      longitude,
      current_weather: true,
      weather_code: true
    }
  });

  return weatherRes.data.current_weather;
}
