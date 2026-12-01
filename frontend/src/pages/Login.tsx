import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { CampoTexto } from "../components/CampoTexto";
import { validarEmail, validarSenha } from "../utils/validacoes";
import { login } from "../services/api";

type Erros = { email?: string; senha?: string };

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const mensagem = (location.state as { msg?: string } | null)?.msg;

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erros, setErros] = useState<Erros>({});
  const [tocado, setTocado] = useState({ email: false, senha: false });
  const [enviando, setEnviando] = useState(false);
  const [erroGeral, setErroGeral] = useState("");

  const formValido = !validarEmail(email) && !validarSenha(senha);

  function handleEmail(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    setEmail(v);
    setErros((prev) => ({ ...prev, email: validarEmail(v) }));
  }

  function handleSenha(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    setSenha(v);
    setErros((prev) => ({ ...prev, senha: validarSenha(v) }));
  }

  function marcar(campo: "email" | "senha") {
    setTocado((t) => ({ ...t, [campo]: true }));
    setErros((e) => ({
      ...e,
      [campo]: campo === "email" ? validarEmail(email) : validarSenha(senha),
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const novos = { email: validarEmail(email), senha: validarSenha(senha) };
    setErros(novos);
    setTocado({ email: true, senha: true });
    if (novos.email || novos.senha) return;

    setEnviando(true);
    setErroGeral("");
    try {
      const { token } = await login(email.trim(), senha);
      localStorage.setItem("token", token);
      navigate("/usuarios");
    } catch (err) {
      setErroGeral((err as Error).message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="pagina">
      <div className="cartao">
        <h1>Entrar</h1>
        {mensagem && <p className="msg-sucesso">{mensagem}</p>}
        <form onSubmit={handleSubmit} noValidate>
          <CampoTexto
            label="E-mail"
            name="email"
            value={email}
            onChange={handleEmail}
            onBlur={() => marcar("email")}
            erro={tocado.email ? erros.email : undefined}
          />
          <CampoTexto
            label="Senha"
            name="senha"
            type="password"
            value={senha}
            onChange={handleSenha}
            onBlur={() => marcar("senha")}
            erro={tocado.senha ? erros.senha : undefined}
          />
          {erroGeral && <p className="msg-erro">{erroGeral}</p>}
          <button disabled={!formValido || enviando}>
            {enviando ? "Entrando…" : "Entrar"}
          </button>
        </form>
        <p>
          Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </div>
    </div>
  );
}