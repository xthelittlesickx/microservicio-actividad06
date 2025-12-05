const express = require("express");
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.status(200).send("Microservicio Act06 activo ✅");
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime_seconds: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.get("/api/saludo", (req, res) => {
  const nombre = req.query.nombre || "Mundo";
  res.json({
    mensaje: `Hola, ${nombre}. Microservicio funcionando correctamente.`,
    version: "1.0.0"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
