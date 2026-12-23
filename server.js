import express from "express";
import cors from "cors";
import pg from "pg";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

app.get("/api/elements", async (req, res) => {
  try {
    const result = await pool.query("SELECT id, name FROM users ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error consultant Neon:", err);
    res.status(500).json({ error: "No s'han pogut obtenir les dades" });
  }
});

app.listen(port, () => {
  console.log(`Servidor escoltant al port ${port}`);
});