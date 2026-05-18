import { Router } from "express";
import { fetchWeather } from "../controllers/weatherController";

const router = Router();

router.get("/", fetchWeather);

export default router;
