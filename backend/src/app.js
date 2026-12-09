import express from "express";
import cors from "cors";
import eventRoutes from "./routes/event-routes.js";
import authRoutes from "./routes/auth-routes.js";

const app = express();
app.use(cors({
  origin: (origin, callback) => callback(null, Boolean(origin && origin === process.env.CORS_ORIGIN)),
}));
app.use(express.json());
app.get("/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString(), student: "2416501075" });
});
app.use("/auth", authRoutes);
app.use("/events", eventRoutes);
app.use((_req, res) => {
  res.status(404).json({ error: { message: "Route not found" } });
});
app.use((error, _req, res, _next) => {
  if (error?.type === "entity.parse.failed") {
    return res.status(400).json({ error: { message: "Invalid JSON" } });
  }
  console.error("API error:", error.name);
  return res.status(500).json({ error: { message: "Server error" } });
});
export default app;
