import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BeyondOrbit backend is running",
    service: "beyondorbit-backend",
  });
});

app.listen(PORT, () => {
  console.log(`BeyondOrbit backend listening on http://localhost:${PORT}`);
});
