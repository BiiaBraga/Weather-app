import React from "react";

type Props = {
  weather: {
    temperature: number;
    windspeed: number;
    weathercode?: number;
    time?: string;
  };
  city: string | null;
};

const getWeatherIcon = (code: number | undefined): string => {
  if (!code) return "🌤️";
  
  // WMO Weather interpretation codes
  if (code === 0 || code === 1) return "☀️"; // Clear sky
  if (code === 2) return "🌤️"; // Partly cloudy
  if (code === 3) return "☁️"; // Overcast
  if (code === 45 || code === 48) return "🌫️"; // Foggy
  if (code === 51 || code === 53 || code === 55) return "🌧️"; // Drizzle
  if (code === 61 || code === 63 || code === 65) return "🌧️"; // Rain
  if (code === 71 || code === 73 || code === 75) return "❄️"; // Snow
  if (code === 77) return "❄️"; // Snow grains
  if (code === 80 || code === 81 || code === 82) return "⛈️"; // Rain showers
  if (code === 85 || code === 86) return "❄️"; // Snow showers
  if (code === 95 || code === 96 || code === 99) return "⛈️"; // Thunderstorm
  
  return "🌤️";
};

const getWeatherDescription = (code: number | undefined): string => {
  if (code === undefined || code === null) return "Clima variável";
  
  if (code === 0) return "Céu limpo e ensolarado";
  if (code === 1) return "Céu limpo (maiormente)";
  if (code === 2) return "Parcialmente nublado";
  if (code === 3) return "Nublado";
  if (code === 4) return "Nublado (muito)";
  if (code === 45 || code === 48) return "Nevoaceiro";
  if (code === 51 || code === 53 || code === 55) return "Garoa";
  if (code === 56 || code === 57) return "Garoa congelante";
  if (code === 61 || code === 63 || code === 65) return "Chuva";
  if (code === 66 || code === 67) return "Chuva congelante";
  if (code === 71 || code === 73 || code === 75) return "Neve";
  if (code === 77) return "Grãos de neve";
  if (code === 80 || code === 81 || code === 82) return "Chuva forte";
  if (code === 85 || code === 86) return "Nevasca";
  if (code === 95 || code === 96 || code === 99) return "Tempestade";
  
  console.warn(`Código de clima desconhecido: ${code}`);
  return "Clima variável";
};

export default function WeatherCard({ weather, city }: Props) {
  const icon = getWeatherIcon(weather.weathercode);
  const description = getWeatherDescription(weather.weathercode);
  const timeFormatted = weather.time ? new Date(weather.time).toLocaleString('pt-BR') : "";

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2 className="city-name">{city}</h2>
        <span className="weather-icon">{icon}</span>
      </div>

      <div className="weather-description">
        {description}
      </div>

      <div className="weather-info">
        <div className="info-item">
          <div className="info-label">🌡️ Temperatura</div>
          <div className="info-value">{weather.temperature}°</div>
          <div style={{ fontSize: '0.8rem', marginTop: '5px' }}>Celsius</div>
        </div>
        <div className="info-item">
          <div className="info-label">💨 Velocidade do Vento</div>
          <div className="info-value">{weather.windspeed}</div>
          <div style={{ fontSize: '0.8rem', marginTop: '5px' }}>km/h</div>
        </div>
      </div>

      {timeFormatted && (
        <div className="time-info">
          ⏰ Atualizado em: {timeFormatted}
        </div>
      )}
    </div>
  );
}
