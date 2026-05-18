import { useState } from "react";
import WeatherCard from "../components/WeatherCard";

interface WeatherData {
  temperature: number;
  windspeed: number;
  weathercode?: number;
  time?: string;
}

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchedCity, setSearchedCity] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!city.trim()) {
      setError("Digite uma cidade!");
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const res = await fetch(`http://localhost:3000/weather?city=${city}`);
      const data = await res.json();
      
      if (data.error) {
        setError(data.error);
        setWeather(null);
      } else {
        setWeather(data);
        setSearchedCity(city);
      }
    } catch (err) {
      setError("Erro ao buscar dados");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading) {
      handleSearch();
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🌤️ Weather App</h1>
        <p>Descubra o clima em qualquer lugar</p>
      </div>

      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Digite o nome da cidade..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button 
          className="search-btn" 
          onClick={handleSearch} 
          disabled={loading}
        >
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </div>

      {error && <div className="error-message">❌ {error}</div>}
      {weather && <WeatherCard weather={weather} city={searchedCity} />}
    </div>
  );
}
