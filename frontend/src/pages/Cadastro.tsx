import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { CampoTexto } from "../components/CampoTexto";
import { cadastrar } from "../services/api";
import {
  cpfValido, mascaraCpf, somenteDigitos,
  validarEmail, validarNome, validarSenhaForte,
} from "../utils/validacoes";

type Campo = "nome" | "email" | "senha" | "cpf";

const vazio = { nome: "", email: "", senha: "", cpf: "" };

const regras: Record<Campo, (v: string) => string> = {
  nome: validarNome,
  email: validarEmail,
  senha: validarSenhaForte,
  cpf: (v) => (cpfValido(v) ? "" : "CPF inválido"),
};

export default function Cadastro() {
  const navigate = useNavigate();
  const [form, setForm] = useState(vazio);
  const [erros, setErros] = useState<Partial<Record<Campo, string>>>({});
  const [tocado, setTocado] = useState<Partial<Record<Campo, boolean>>>({});
  const [enviando, setEnviando] = useState(false);
  const [erroGeral, setErroGeral] = useState("");

  const formValido = (Object.keys(regras) as Campo[]).every((c) => !regras[c](form[c]));
  const erroDe = (c: Campo) => (tocado[c] ? erros[c] : undefined);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const name = e.target.name as Campo;
    const value = name === "cpf" ? mascaraCpf(e.target.value) : e.target.value;
    setForm((f) => ({ ...f, [name]: value }));
    setErros((er) => ({ ...er, [name]: regras[name](value) }));
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
    const name = e.target.name as Campo;
    setTocado((t) => ({ ...t, [name]: true }));
    setErros((er) => ({ ...er, [name]: regras[name](form[name]) }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const novos: Partial<Record<Campo, string>> = {};
    (Object.keys(regras) as Campo[]).forEach((c) => {
      novos[c] = regras[c](form[c]);
    });
    setErros(novos);
    setTocado({ nome: true, email: true, senha: true, cpf: true });
    if (Object.values(novos).some(Boolean)) return;

    setEnviando(true);
    setErroGeral("");
    try {
      await cadastrar({
        nome: form.nome.trim(),
        email: form.email.trim(),
        senha: form.senha,
        cpf: somenteDigitos(form.cpf),
      });
      navigate("/login", { state: { msg: "Cadastro realizado! Faça seu login." } });
    } catch (err) {
      setErroGeral((err as Error).message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="pagina">
      <div className="cartao">
        <h1>Criar conta</h1>
        <form onSubmit={handleSubmit} noValidate>
          <CampoTexto label="Nome completo" name="nome" value={form.nome}
            onChange={handleChange} onBlur={handleBlur} erro={erroDe("nome")} />
          <CampoTexto label="E-mail" name="email" value={form.email}
            onChange={handleChange} onBlur={handleBlur} erro={erroDe("email")} />
          <CampoTexto label="CPF" name="cpf" value={form.cpf} inputMode="numeric"
            onChange={handleChange} onBlur={handleBlur} erro={erroDe("cpf")} />
          <CampoTexto label="Senha" name="senha" type="password" value={form.senha}
            onChange={handleChange} onBlur={handleBlur} erro={erroDe("senha")} />
          {erroGeral && <p className="msg-erro">{erroGeral}</p>}
          <button disabled={!formValido || enviando}>
            {enviando ? "Cadastrando…" : "Cadastrar"}
          </button>
        </form>
        <p>
          Já tem conta? <Link to="/login">Entrar</Link>
        </p>
      </div>
    </div>
  );
}