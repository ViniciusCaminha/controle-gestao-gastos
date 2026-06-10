import { Routes, Route } from "react-router-dom";

import Login from "./components/Login/Login";
import Menu from "./components/Menu/Menu";
import RegistroVendas from "./components/RegistroVendas/RegistroVendas";
import GastosDespesas from "./components/GastosDespesas/GastosDespesas";
import FluxoCaixa from "./components/FluxoCaixa/FluxoCaixa";
import Estoque from "./components/Estoque/Estoque";
import ResumoDoDia from "./components/ResumoDoDia/ResumoDoDia";
import ResumoSemanal from "./components/ResumoSemanal/ResumoSemanal";
import Admin from "./components/Admin/Admin";
import Cadastro from "./components/Cadastro/Cadastro";
import DetalheVenda from "./components/DetalheVenda/Detalhes";
import EsqueciSenha from "./components/EsqueciSenha/EsqueciSenha";
import RotaProtegida from "./components/RotaProtegida/RotaProtegida";
import RotaAdmin from "./components/RotaAdmin/RotaAdmin";

import './index.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/menu" element={<RotaProtegida><Menu /></RotaProtegida>} />
      <Route path="/registro-vendas" element={<RotaProtegida><RegistroVendas /></RotaProtegida>} />
      <Route path="/gastos-despesas" element={<RotaProtegida><GastosDespesas /></RotaProtegida>} />
      <Route path="/fluxo-caixa" element={<RotaProtegida><FluxoCaixa /></RotaProtegida>} />
      <Route path="/estoque" element={<RotaProtegida><Estoque /></RotaProtegida>} />
      <Route path="/resumo-dia" element={<RotaProtegida><ResumoDoDia /></RotaProtegida>} />
      <Route path="/resumo-semanal" element={<RotaProtegida><ResumoSemanal /></RotaProtegida>} />
      <Route path="/admin" element={<RotaAdmin><Admin /></RotaAdmin>} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/detalhe-venda" element={<RotaProtegida><DetalheVenda /></RotaProtegida>} />
      <Route path="/esqueci-senha" element={<EsqueciSenha />} />
    </Routes>
  );
}

export default App;
