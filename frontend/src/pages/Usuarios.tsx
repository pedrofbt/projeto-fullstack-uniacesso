import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { ErroApi, listarUsuarios, type Usuario } from "../services/api";

export default function Usuarios() {
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  function sair() {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  }

  useEffect(() => {
    listarUsuarios()
      .then(setUsuarios)
      .catch((err) => {
        if (err instanceof ErroApi && err.status === 401) {
          localStorage.removeItem("token");
          navigate("/login", { replace: true });
        } else {
          setErro((err as Error).message);
        }
      })
      .finally(() => setCarregando(false));
  }, [navigate]);

  return (
    <div className="pagina">
      <div className="cartao cartao-largo">
        <h1>Usuários</h1>
        {carregando && <p>Carregando…</p>}
        {erro && <p className="msg-erro">{erro}</p>}
        {!carregando && !erro && (
          <table>
            <thead>
              <tr><th>ID</th><th>Nome</th><th>E-mail</th><th>CPF</th></tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td><td>{u.nome}</td><td>{u.email}</td><td>{u.cpf}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <button onClick={sair}>Sair</button>
      </div>
    </div>
  );
}