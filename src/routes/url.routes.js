import express from "express";
import {
  shortenUrl,
  getAllUrls,
  deleteUrl,
} from "../controllers/url.controller.js";

const router = express.Router();

// When someone POSTs to /api/shorten → run shortenUrl
router.post("/shorten", shortenUrl);

// When someone GETs /api/urls → run getAllUrls
router.get("/urls", getAllUrls);

// When someone DELETEs /api/urls/:shortCode → run deleteUrl
router.delete("/urls/:shortCode", deleteUrl);

export default router;