const API = import.meta.env.VITE_API_URL;

export type NovoUsuario = { nome: string; email: string; senha: string; cpf: string };
export type Usuario = { id: number; nome: string; email: string; cpf: string; criadoEm: string };

export class ErroApi extends Error {
  status: number;
  constructor(mensagem: string, status: number) {
    super(mensagem);
    this.status = status;
  }
}

async function requisitar(caminho: string, opcoes: RequestInit = {}) {
  const token = localStorage.getItem("token");
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(`${API}${caminho}`, { ...opcoes, headers, signal: AbortSignal.timeout(8000) });
  } catch {
    throw new ErroApi("Não foi possível conectar ao servidor. Tente novamente.", 0);
  }
  const dados = await res.json().catch(() => ({}));
  if (!res.ok) throw new ErroApi(dados.erro ?? "Erro inesperado", res.status);
  return dados;
}

export function login(email: string, senha: string): Promise<{ token: string }> {
  return requisitar("/auth/login", { method: "POST", body: JSON.stringify({ email, senha }) });
}

export function cadastrar(dados: NovoUsuario) {
  return requisitar("/usuarios", { method: "POST", body: JSON.stringify(dados) });
}

export function listarUsuarios(): Promise<Usuario[]> {
  return requisitar("/usuarios");
}