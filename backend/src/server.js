import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import spaceRoutes from "./routes/spaceRoutes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "https://frontend.rastogi-vibe88.workers.dev",
  ...(process.env.CLIENT_URL ? [process.env.CLIENT_URL] : []),
];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json());

app.use("/api/space", spaceRoutes);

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
