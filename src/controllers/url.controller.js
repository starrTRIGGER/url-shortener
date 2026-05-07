import { nanoid } from "nanoid";
import pool from "../config/db.js";


// POST /api/shorten — Create a short URL

export const shortenUrl = async (req, res) => {
  // req.body contains the data sent by the user
  const { original_url } = req.body;

  // Validate — make sure they actually sent a URL
  if (!original_url) {
    return res.status(400).json({ error: "original_url is required" });
  }

  try {
    // Generate a random 6-character short code e.g "aB3xYz"
    const short_code = nanoid(6);

    // Save to database and return the saved row
    const result = await pool.query(
      `INSERT INTO urls (original_url, short_code)
       VALUES ($1, $2) RETURNING *`,
      [original_url, short_code]
    );

    // Send back the created URL data
    res.status(201).json({
      message: "✅ Short URL created!",
      data: result.rows[0],
      short_url: `http://localhost:3000/${short_code}`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// GET /:shortCode — Redirect to original URL

export const redirectUrl = async (req, res) => {
  const { shortCode } = req.params;

  try {
    // Find the URL in the database
    const result = await pool.query(
      `SELECT * FROM urls WHERE short_code = $1`,
      [shortCode]
    );

    // If not found, return 404
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    // Add 1 to the click count
    await pool.query(
      `UPDATE urls SET clicks = clicks + 1 WHERE short_code = $1`,
      [shortCode]
    );

    // Redirect the user to the original URL
    res.redirect(result.rows[0].original_url);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// GET /api/urls — Get all shortened URLs

export const getAllUrls = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM urls ORDER BY created_at DESC`
    );
    res.json({ data: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// DELETE /api/urls/:shortCode — Delete a URL

export const deleteUrl = async (req, res) => {
  const { shortCode } = req.params;

  try {
    const result = await pool.query(
      `DELETE FROM urls WHERE short_code = $1 RETURNING *`,
      [shortCode]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    res.json({ message: "✅ URL deleted successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};