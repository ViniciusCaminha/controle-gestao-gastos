import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";
import { criar } from "../../services/dadosService";
import "./Cadastro.css";

export default function Cadastro() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cadastrar: cadastrarAuth } = useAuth();
  const voltarPara = location.state?.voltarPara || "/";

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");

  async function cadastrar() {
    if (!nome || !email || !senha || !confirmarSenha) {
      setErro("Preencha todos os campos.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }

    if (senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    try {
      const usuario = await cadastrarAuth(nome, email, senha);

      await criar("usuarios", {
        id: usuario.uid,
        nome,
        email,
        criadoEm: new Date().toISOString(),
      });

      setErro("");
      navigate(voltarPara === "/" ? "/menu" : voltarPara);
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setErro("Já existe uma conta com esse e-mail.");
        return;
      }

      setErro("Não foi possível realizar o cadastro. Verifique os dados.");
    }
  }

  return (
    <div className="cadastro-page">
      <div className="cadastro-card">
        <h1>Cadastro</h1>
        <p>Crie uma conta para acessar o sistema.</p>

        <form className="cadastro-form">
          <label>Nome completo</label>
          <input
            type="text"
            placeholder="Digite seu nome"
            value={nome}
            onChange={(e) => {
              setNome(e.target.value);
              setErro("");
            }}
          />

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

          <label>Senha</label>
          <input
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={senha}
            onChange={(e) => {
              setSenha(e.target.value);
              setErro("");
            }}
          />

          <label>Confirmar senha</label>
          <input
            type="password"
            placeholder="Repita a senha"
            value={confirmarSenha}
            onChange={(e) => {
              setConfirmarSenha(e.target.value);
              setErro("");
            }}
          />

          {erro && <p className="erro-msg">{erro}</p>}

          <div className="cadastro-buttons">
            <button type="button" onClick={() => navigate(voltarPara)}>
              Voltar
            </button>

            <button type="button" onClick={cadastrar}>
              Cadastrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
