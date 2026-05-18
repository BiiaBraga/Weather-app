import { Request, Response } from "express";
import { getWeatherByCity } from "../api/weatherService";

export async function fetchWeather(req: Request, res: Response) {
  try {
    const { city } = req.query;
    if (!city) {
      return res.status(400).json({ error: "Cidade é obrigatória" });
    }

    const weather = await getWeatherByCity(city as string);
    res.json(weather);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
