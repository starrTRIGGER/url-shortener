import express from "express";
import dotenv from "dotenv";
import urlRoutes from "./routes/url.routes.js";
import createTable from "./models/url.model.js";
import { redirectUrl } from "./controllers/url.controller.js";

dotenv.config();

const app = express();

// Middleware — allows Express to read JSON from request body
app.use(express.json());

// Create database table when app starts
createTable();

// Health check — visiting / tells you the API is alive
app.get("/", (req, res) => {
  res.json({ message: "🚀 URL Shortener API is running!" });
});

// All routes that start with /api go to urlRoutes
app.use("/api", urlRoutes);

// Redirect route — e.g. visiting /aB3xYz redirects to original URL
app.get("/:shortCode", redirectUrl);

export default app;