const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

app.get("/", (req, res) => {
  res.json({ ok: true, missatge: "Servidor actiu" });
});

app.post("/api/login", async (req, res) => {
  const { name, password } = req.body || {};

  if (!name || !password) {
    return res.status(400).json({ error: "Falta el nom d'usuari o la contrasenya." });
  }

  try {
    const resultat = await pool.query(
      "SELECT id, name, password_hash, role FROM users_pass WHERE name = $1 AND active = TRUE",
      [name.trim()]
    );

    if (resultat.rows.length === 0) {
      return res.status(401).json({ error: "Usuari o contrasenya incorrectes." });
    }

    const usuari = resultat.rows[0];
    const contrasenyaCorrecta = await bcrypt.compare(password, usuari.password_hash);

    if (!contrasenyaCorrecta) {
      return res.status(401).json({ error: "Usuari o contrasenya incorrectes." });
    }

    res.json({
      ok: true,
      user: {
        id: usuari.id,
        name: usuari.name,
        role: usuari.role
      }
    });
  } catch (err) {
    console.error("Error a /api/login:", err);
    res.status(500).json({ error: "Error intern del servidor." });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor escoltant al port ${PORT}`);
});
```[cite: 10]

Recorda pujar aquest `server.js` al repositori del teu servidor perquè Render el torni a desplegar (i assegura't que a la pàgina estàtica el fitxer tingui el nom que serveix el lloc, habitualment `index.html`)[cite: 4, 5, 6].