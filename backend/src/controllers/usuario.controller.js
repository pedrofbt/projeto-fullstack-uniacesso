import bcrypt from "bcrypt";
import repo from "../repositories/usuario.repository.js";

export async function listar(req, res) {
  const usuarios = await repo.listar();
  return res.status(200).json(usuarios);
}

export async function buscarPorId(req, res) {
  const usuario = await repo.buscarPorId(Number(req.params.id));
  if (!usuario) {
    return res.status(404).json({ erro: "Não encontrado" });
  }
  return res.json(usuario);
}

export async function criar(req, res) {
  const { nome, email, senha, cpf } = req.body ?? {};
  if (!nome || !email || !senha || !cpf) {
    return res.status(400).json({ erro: "Campos obrigatórios" });
  }
    if ([nome, email, senha, cpf].some((v) => typeof v !== "string")) {
    return res.status(400).json({ erro: "Campos devem ser texto" });
  }
  if (nome.length > 120) {
    return res.status(400).json({ erro: "Nome muito longo (máx. 120)" });
  }
  if (await repo.buscarPorEmail(email)) {
    return res.status(409).json({ erro: "E-mail já cadastrado" });
  }
  const senhaHash = await bcrypt.hash(senha, 10);
  try {
    const usuario = await repo.criar({ nome, email, senhaHash, cpf: cpf.replace(/\D/g, "") });
    return res.status(201).json(usuario);
  } catch (e) {
    if (e.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ erro: "E-mail ou CPF já cadastrado" });
    }
    throw e;
  }
}

export async function atualizar(req, res) {
  const { nome, email, cpf } = req.body ?? {};
  const dados = {};
  if (nome) dados.nome = nome;
  if (email) dados.email = email;
  if (cpf) dados.cpf = cpf.replace(/\D/g, "");

  const usuario = await repo.atualizar(Number(req.params.id), dados);
  if (!usuario) {
    return res.status(404).json({ erro: "Não encontrado" });
  }
  return res.json(usuario);
}

export async function remover(req, res) {
  const removido = await repo.remover(Number(req.params.id));
  if (!removido) {
    return res.status(404).json({ erro: "Não encontrado" });
  }
  return res.status(204).send();
}