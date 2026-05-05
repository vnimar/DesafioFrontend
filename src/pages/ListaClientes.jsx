import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { aplicarMascaraCpf, aplicarMascaraTelefone } from "../utils/mascaras";

const ListaClientes = () => {
  const [clientes, setClientes] = useState([]);
  const { usuario } = useAuth();
  const isAdmin = usuario?.role === "ADMIN";

  const [excluirId, setExcluirId] = useState(null);

  const carregar = () => {
    api
      .get("/clientes")
      .then((response) => setClientes(response.data))
      .catch((error) => console.error(error));
  };

  useEffect(() => carregar(), []);

  const solicitarExclusao = (id) => setExcluirId(id);
  const cancelarExclusao = () => setExcluirId(null);

  const confirmarExclusao = async () => {
    try {
      await api.delete(`/clientes/${excluirId}`);
      carregar();
    } catch (error) {
      alert(
        "Erro ao excluir: " + (error.response?.data?.message || error.message),
      );
    } finally {
      setExcluirId(null);
    }
  };

  return (
    <div>
      <div className="card shadow">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="fw-bold text-primary mb-0">📋 Lista de Clientes</h2>
            {isAdmin && (
              <Link to="/clientes/novo" className="btn btn-primary shadow-sm">
                + Novo Cliente
              </Link>
            )}
          </div>
          <p className="text-muted">
            Logado como: {usuario?.username} ({usuario?.role})
          </p>

          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Nome</th>
                <th>CPF</th>
                <th>Cidade/UF</th>
                <th>Telefones</th>
                <th>E-mails</th>
                {isAdmin && <th>Ações</th>}
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.nome}</td>
                  <td>{aplicarMascaraCpf(cliente.cpf)}</td>
                  <td>
                    {cliente.endereco?.cidade}/{cliente.endereco?.uf}
                  </td>
                  <td>
                    {cliente.telefones?.map((t) => (
                      <div key={t.tipo + t.numero}>
                        {t.tipo}: {aplicarMascaraTelefone(t.numero)}
                      </div>
                    ))}
                  </td>
                  <td>{cliente.emails?.map((e) => e.email).join(", ")}</td>
                  {isAdmin && (
                    <td>
                      <Link
                        to={`/clientes/editar/${cliente.id}`}
                        className="btn btn-sm btn-outline-secondary me-1"
                      >
                        Editar
                      </Link>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => solicitarExclusao(cliente.id)}
                      >
                        Excluir
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {excluirId && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          role="dialog"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmar exclusão</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={cancelarExclusao}
                ></button>
              </div>
              <div className="modal-body">
                <p>Tem certeza que deseja excluir este cliente?</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={cancelarExclusao}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={confirmarExclusao}
                >
                  Excluir
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListaClientes;
