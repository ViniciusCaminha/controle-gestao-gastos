import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from "../../contexts/useAuth";
import { listar } from "../../services/dadosService";
import { usuarioTemPerfilAdmin } from "../../utils/adminAccess";


import "./Menu.css";

export default function Menu() {
  const navigate = useNavigate();
  const { sair, usuario } = useAuth();
  const [mostrarAdmin, setMostrarAdmin] = useState(false);

  useEffect(() => {
    async function verificarAdmin() {
      const usuarios = await listar("usuarios");
      const cadastroUsuario = usuarios.find(
        (item) =>
          String(item.id) === String(usuario?.uid) ||
          item.email?.toLowerCase() === usuario?.email?.toLowerCase()
      );

      setMostrarAdmin(usuarioTemPerfilAdmin(usuario, cadastroUsuario));
    }

    if (usuario) {
      verificarAdmin();
    }
  }, [usuario]);

  async function fazerLogout() {
    await sair();
    navigate("/");
  }

  return (
    <div className="menu-page">
      
      <button className="logout-icon-button" onClick={fazerLogout}>
        <LogOut color="#ffffff" strokeWidth={3}/>
      </button>

      <h1 className="menu-title">Menu Principal</h1>

      <div className="menu-grid">
        <button
          className="menu-card"
          onClick={() => navigate("/registro-vendas")}
        >
          Registro de Vendas
        </button>

        <button
          className="menu-card"
          onClick={() => navigate("/gastos-despesas")}
        >
          Gastos / Despesas
        </button>

        <button className="menu-card" onClick={() => navigate("/fluxo-caixa")}>
          Fluxo de Caixa
        </button>

        <button className="menu-card" onClick={() => navigate("/estoque")}>
          Estoque
        </button>

        <button className="menu-card" onClick={() => navigate("/resumo-dia")}>
          Resumo Diário
        </button>

        <button
          className="menu-card"
          onClick={() => navigate("/resumo-semanal")}
        >
          Resumo Semanal
        </button>

        {mostrarAdmin && (
          <button
            className="menu-card admin-menu-card"
            onClick={() => navigate("/admin")}
          >
            <ShieldCheck size={34} />
            Painel Admin
          </button>
        )}
      </div>
    </div>
  );
}
