import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import FormCliente from "../components/FormCliente";

const ClienteFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cliente, setCliente] = useState(null);
  const [loading, setLoading] = useState(!!id);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    if (id) {
      setLoading(true);
      api
        .get(`/clientes/${id}`)
        .then((response) => setCliente(response.data))
        .catch((error) => {
          console.error(error);
          setErro("Erro ao carregar cliente.");
          navigate("/clientes");
        })
        .finally(() => setLoading(false));
    }
  }, [id, navigate]);

  const handleSubmit = async (dados) => {
    try {
      if (id) {
        await api.put(`/clientes/${id}`, dados);
      } else {
        await api.post("/clientes", dados);
      }
      setErro(null);
      navigate("/clientes");
    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      setErro(msg);
    }
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Carregando...</span>
          </div>
          <p className="mt-2">Carregando dados do cliente...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-body">
          <h2 className="fw-bold text-primary mb-4">
            {id ? "✏️ Editar Cliente" : "Novo Cliente"}
          </h2>
          <FormCliente
            onSubmit={handleSubmit}
            dadosIniciais={cliente}
            erro={erro}
          />
        </div>
      </div>
    </div>
  );
};

export default ClienteFormPage;
