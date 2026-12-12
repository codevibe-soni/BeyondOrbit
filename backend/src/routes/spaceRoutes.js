import express from "express";
import { fetchNasaApod, validateApodDate } from "../services/nasaApodService.js";
import { translateApodToHindi } from "../services/translationService.js";
import {
  fetchAsteroidFeed,
  fetchAsteroidById,
  validateDateRange,
} from "../services/nasaAsteroidService.js";

const router = express.Router();

router.get("/apod", async (req, res) => {
  try {
    const date = typeof req.query.date === "string" ? req.query.date.trim() : "";
    const validationError = validateApodDate(date);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const { data, cached } = await fetchNasaApod(date || undefined);

    return res.status(200).json({
      success: true,
      cached,
      data,
    });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({
      success: false,
      message: error.message || "Failed to fetch NASA Astronomy Picture of the Day.",
    });
  }
});

router.post("/apod/translate", async (req, res) => {
  try {
    const { title, explanation, date } = req.body || {};

    if (!title || !explanation) {
      return res.status(400).json({
        success: false,
        message: "Both title and explanation are required for translation.",
      });
    }

    const { data, cached } = await translateApodToHindi({
      title,
      explanation,
      date,
    });

    return res.status(200).json({
      success: true,
      cached,
      data,
    });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({
      success: false,
      message: error.message || "Failed to translate APOD content.",
    });
  }
});

router.get("/asteroids", async (req, res) => {
  try {
    const startDate =
      typeof req.query.start_date === "string" ? req.query.start_date.trim() : "";
    const endDate =
      typeof req.query.end_date === "string" ? req.query.end_date.trim() : "";

    const validationError = validateDateRange(startDate, endDate);
    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const result = await fetchAsteroidFeed({
      startDate: startDate || undefined,
      endDate: endDate || undefined,
    });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({
      success: false,
      message: error.message || "Failed to fetch Near-Earth Asteroids.",
    });
  }
});

router.get("/asteroids/:id", async (req, res) => {
  try {
    const { data, cached } = await fetchAsteroidById(req.params.id);
    return res.status(200).json({
      success: true,
      cached,
      data,
    });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({
      success: false,
      message: error.message || "Failed to fetch asteroid details.",
    });
  }
});

export default router;
