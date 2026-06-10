import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";

export default function RotaProtegida({ children }) {
  const { autenticado, carregando } = useAuth();

  if (carregando) {
    return <div className="loading-page">Carregando...</div>;
  }

  if (!autenticado) {
    return <Navigate to="/" replace />;
  }

  return children;
}
