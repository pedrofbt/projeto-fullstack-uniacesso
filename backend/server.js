import usuarioRoutes from "./src/routes/usuario.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import pool from "./src/database/connection.js";
import express from "express";
import cors from "cors";
const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/usuarios", usuarioRoutes);
app.use("/auth", authRoutes);

app.get("/aluno", (req, res) => {
  res.status(200).json({
    nome: "Pedro Henrique",
    curso: "Análise e Desenvolvimento de Sistemas",
    matricula: "2525050063",
  });
});

app.get("/aluno/:matricula", (req, res) => {
  const { matricula } = req.params;
  res.json({ matricula });
});

await pool.query("SELECT 1");
console.log("MySQL conectado");
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ erro: "JSON inválido" });
  }
  return res.status(500).json({ erro: "Erro interno" });
});