/**
 * SkyDay backend (minimal)
 * Routes: GET /api/events
 *         POST /api/events
 *         PUT /api/events/:id
 *         DELETE /api/events/:id
 *
 * Expects DATABASE_URL env var (Postgres)
 */

const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://localhost/skyday"
});

app.get("/api/health", (req, res) => res.json({ ok: true }));

app.get("/api/events", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM events ORDER BY start_ts");
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "db error" });
  }
});

app.post("/api/events", async (req, res) => {
  try {
    const { title, description, start_ts, end_ts, color, all_day } = req.body;
    const q = `
      INSERT INTO events (title, description, start_ts, end_ts, color, all_day)
      VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`;
    const values = [title, description, start_ts, end_ts, color, all_day];
    const { rows } = await pool.query(q, values);
    res.status(201).json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "db error" });
  }
});

app.put("/api/events/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description, start_ts, end_ts, color, all_day } = req.body;
    const q = `
      UPDATE events SET title=$1, description=$2, start_ts=$3, end_ts=$4, color=$5, all_day=$6
      WHERE id=$7 RETURNING *`;
    const values = [title, description, start_ts, end_ts, color, all_day, id];
    const { rows } = await pool.query(q, values);
    res.json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "db error" });
  }
});

app.delete("/api/events/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await pool.query("DELETE FROM events WHERE id=$1", [id]);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "db error" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("SkyDay backend listening on", port));
