import pool from "../database/connection.js";
import Usuario from "../models/usuario.model.js";

export default {
  async listar() {
    const [rows] = await pool.execute("SELECT * FROM usuarios ORDER BY id");
    return rows.map(Usuario.fromRow);
  },

  async buscarPorId(id) {
    const [rows] = await pool.execute("SELECT * FROM usuarios WHERE id = ?", [id]);
    return rows[0] ? Usuario.fromRow(rows[0]) : null;
  },

  async buscarPorEmail(email) {
    const [rows] = await pool.execute("SELECT * FROM usuarios WHERE email = ?", [email]);
    return rows[0] ? Usuario.fromRow(rows[0]) : null;
  },

  async criar({ nome, email, senhaHash, cpf }) {
    const [r] = await pool.execute(
      "INSERT INTO usuarios (nome, email, senha_hash, cpf) VALUES (?, ?, ?, ?)",
      [nome, email, senhaHash, cpf]
    );
    return this.buscarPorId(r.insertId);
  },

  async atualizar(id, { nome, email, cpf }) {
    await pool.execute(
      "UPDATE usuarios SET nome = COALESCE(?, nome), email = COALESCE(?, email), cpf = COALESCE(?, cpf) WHERE id = ?",
      [nome ?? null, email ?? null, cpf ?? null, id]
    );
    return this.buscarPorId(id);
  },

  async remover(id) {
    const [r] = await pool.execute("DELETE FROM usuarios WHERE id = ?", [id]);
    return r.affectedRows > 0;
  },
};