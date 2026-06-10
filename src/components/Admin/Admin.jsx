import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Pencil, Plus, Save, Trash2, Users, X } from "lucide-react";
import { atualizar, listar, remover } from "../../services/dadosService";
import "./Admin.css";

function formatarDataCadastro(data) {
  if (!data) return "-";

  return new Date(data).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export default function Admin() {
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [nomeEditado, setNomeEditado] = useState("");
  const [emailEditado, setEmailEditado] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    carregarUsuarios();
  }, []);

  async function carregarUsuarios() {
    setCarregando(true);
    const usuariosData = await listar("usuarios");
    setUsuarios(usuariosData);
    setCarregando(false);
  }

  function abrirEdicao(usuario) {
    setUsuarioEditando(usuario);
    setNomeEditado(usuario.nome || "");
    setEmailEditado(usuario.email || "");
    setErro("");
  }

  function cancelarEdicao() {
    setUsuarioEditando(null);
    setNomeEditado("");
    setEmailEditado("");
    setErro("");
  }

  async function salvarEdicao() {
    if (!nomeEditado.trim() || !emailEditado.trim()) {
      setErro("Preencha nome e e-mail.");
      return;
    }

    const usuarioAtualizado = {
      ...usuarioEditando,
      nome: nomeEditado.trim(),
      email: emailEditado.trim(),
      atualizadoEm: new Date().toISOString(),
    };

    await atualizar("usuarios", usuarioEditando.id, usuarioAtualizado);

    setUsuarios((lista) =>
      lista.map((usuario) =>
        String(usuario.id) === String(usuarioEditando.id) ? usuarioAtualizado : usuario
      )
    );

    cancelarEdicao();
  }

  async function excluirUsuario(usuario) {
    const confirmar = window.confirm(
      `Remover o cadastro de ${usuario.nome || usuario.email}?`
    );

    if (!confirmar) return;

    await remover("usuarios", usuario.id);
    setUsuarios((lista) =>
      lista.filter((item) => String(item.id) !== String(usuario.id))
    );
  }

  function abrirCadastroUsuario() {
    navigate("/cadastro", { state: { voltarPara: "/admin" } });
  }

  return (
    <div className="admin-page">
      <div className="admin-topbar">
        <button className="admin-icon-button" onClick={() => navigate("/menu")} title="Voltar">
          <ArrowLeft size={24} />
        </button>

        <div>
          <h1>Admin de Usuarios</h1>
          <p>Edite apenas os cadastros dos usuarios do sistema.</p>
        </div>

        <button className="admin-primary-button" onClick={abrirCadastroUsuario}>
          <Plus size={20} />
          Novo usuario
        </button>
      </div>

      <main className="admin-users-panel">
        <div className="admin-users-header">
          <div>
            <span className="admin-section-icon">
              <Users size={24} />
            </span>
            <h2>Cadastros</h2>
          </div>
          <strong>{usuarios.length} usuario(s)</strong>
        </div>

        {carregando ? (
          <p className="admin-empty">Carregando usuarios...</p>
        ) : usuarios.length === 0 ? (
          <div className="admin-empty-state">
            <Users size={42} />
            <p>Nenhum usuario cadastrado ainda.</p>
            <button onClick={abrirCadastroUsuario}>Cadastrar usuario</button>
          </div>
        ) : (
          <div className="admin-users-table-wrap">
            <table className="admin-users-table">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>E-mail</th>
                  <th>Criado em</th>
                  <th>Acoes</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((usuario) => {
                  const editando = String(usuarioEditando?.id) === String(usuario.id);

                  return (
                    <tr key={usuario.id}>
                      <td>
                        {editando ? (
                          <input
                            value={nomeEditado}
                            onChange={(e) => setNomeEditado(e.target.value)}
                            placeholder="Nome do usuario"
                          />
                        ) : (
                          usuario.nome || "-"
                        )}
                      </td>
                      <td>
                        {editando ? (
                          <input
                            value={emailEditado}
                            onChange={(e) => setEmailEditado(e.target.value)}
                            placeholder="email@exemplo.com"
                            type="email"
                          />
                        ) : (
                          usuario.email || "-"
                        )}
                      </td>
                      <td>{formatarDataCadastro(usuario.criadoEm)}</td>
                      <td>
                        <div className="admin-row-actions">
                          {editando ? (
                            <>
                              <button className="save" onClick={salvarEdicao} title="Salvar">
                                <Save size={18} />
                              </button>
                              <button className="cancel" onClick={cancelarEdicao} title="Cancelar">
                                <X size={18} />
                              </button>
                            </>
                          ) : (
                            <>
                              <button className="edit" onClick={() => abrirEdicao(usuario)} title="Editar">
                                <Pencil size={18} />
                              </button>
                              <button className="delete" onClick={() => excluirUsuario(usuario)} title="Excluir">
                                <Trash2 size={18} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {erro && <p className="admin-error">{erro}</p>}
      </main>
    </div>
  );
}
