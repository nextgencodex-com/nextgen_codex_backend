import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import routes from "./routes/index.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import db from "./config/database.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();

// Allowed browser origins. Set CORS_ORIGINS in .env as a comma-separated list;
// the local dev servers and the production site are always allowed.
const defaultOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "https://www.nextgencodex.site",
  "https://nextgencodex.site",
];
const allowedOrigins = [
  ...defaultOrigins,
  ...(process.env.CORS_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean),
];

// Middlewares
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, "../public")));

// Health check: lets the frontend show whether the API and database are reachable
app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ success: true, data: { api: "up", database: "up" }, message: "OK" });
  } catch (error) {
    res.status(503).json({
      success: false,
      data: { api: "up", database: "down" },
      message: `Database unreachable: ${error.code || error.message}`,
    });
  }
});

// Routes
app.use("/api", routes);

// Error Handler (LAST)
app.use(errorMiddleware);

export default app;
