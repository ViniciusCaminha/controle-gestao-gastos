import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";
import { listar } from "../../services/dadosService";
import { usuarioTemPerfilAdmin } from "../../utils/adminAccess";
import "./RotaAdmin.css";

export default function RotaAdmin({ children }) {
  const navigate = useNavigate();
  const { usuario, autenticado, carregando } = useAuth();
  const [verificando, setVerificando] = useState(true);
  const [autorizado, setAutorizado] = useState(false);

  useEffect(() => {
    async function verificarAdmin() {
      if (carregando) return;

      if (!autenticado || !usuario) {
        setAutorizado(false);
        setVerificando(false);
        return;
      }

      const usuarios = await listar("usuarios");
      const cadastroUsuario = usuarios.find(
        (item) =>
          String(item.id) === String(usuario.uid) ||
          item.email?.toLowerCase() === usuario.email?.toLowerCase()
      );

      setAutorizado(usuarioTemPerfilAdmin(usuario, cadastroUsuario));
      setVerificando(false);
    }

    verificarAdmin();
  }, [autenticado, carregando, usuario]);

  if (carregando || verificando) {
    return <div className="loading-page">Carregando...</div>;
  }

  if (!autenticado) {
    return <Navigate to="/" replace />;
  }

  if (!autorizado) {
    return (
      <div className="admin-bloqueado-page">
        <div className="admin-bloqueado-card">
          <h1>Acesso restrito</h1>
          <p>Somente o administrador pode acessar esta tela.</p>
          <button type="button" onClick={() => navigate("/menu")}>
            Voltar ao menu
          </button>
        </div>
      </div>
    );
  }

  return children;
}
