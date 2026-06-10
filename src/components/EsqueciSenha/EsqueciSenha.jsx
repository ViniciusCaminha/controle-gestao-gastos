import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";
import "./EsqueciSenha.css";

export default function EsqueciSenha() {
  const navigate = useNavigate();
  const { recuperarSenha } = useAuth();

  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);

  async function enviarRecuperacao() {
    if (!email) {
      setErro("Informe seu e-mail.");
      return;
    }

    try {
      await recuperarSenha(email);
      setErro("");
      setSucesso(true);
    } catch {
      setErro("Não foi possível enviar a recuperação. Confira o e-mail.");
    }
  }

  if (sucesso) {
    return (
      <div className="senha-page">
        <div className="senha-card">
          <h1>E-mail enviado!</h1>
          <p>Enviamos um link para redefinir sua senha pelo Firebase.</p>
          <button
            type="button"
            className="btn-primario"
            onClick={() => navigate("/")}
          >
            Ir para o Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="senha-page">
      <div className="senha-card">
        <h1>Recuperar Senha</h1>
        <p>Informe o e-mail cadastrado na sua conta.</p>

        <form className="senha-form">
          <label>E-mail</label>
          <input
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErro("");
            }}
          />

          {erro && <p className="erro-msg">{erro}</p>}

          <button type="button" className="btn-primario" onClick={enviarRecuperacao}>
            Enviar recuperação
          </button>

          <button type="button" className="btn-secundario" onClick={() => navigate("/")}>
            Voltar
          </button>
        </form>
      </div>
    </div>
  );
}
