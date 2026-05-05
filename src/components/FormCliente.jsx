import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  aplicarMascaraCpf,
  removerMascaraCpf,
  aplicarMascaraCep,
  removerMascaraCep,
  aplicarMascaraTelefone,
  removerMascaraTelefone,
} from "../utils/mascaras";

const telefoneInicial = { tipo: "CELULAR", numero: "" };
const emailInicial = { email: "" };

const FormCliente = ({ onSubmit, dadosIniciais = null, erro }) => {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [endereco, setEndereco] = useState({
    cep: "",
    logradouro: "",
    bairro: "",
    cidade: "",
    uf: "",
    complemento: "",
  });
  const [telefones, setTelefones] = useState([{ ...telefoneInicial }]);
  const [emails, setEmails] = useState([{ ...emailInicial }]);

  useEffect(() => {
    if (dadosIniciais) {
      setNome(dadosIniciais.nome || "");
      setCpf(aplicarMascaraCpf(dadosIniciais.cpf) || "");
      setEndereco({
        ...dadosIniciais.endereco,
        cep: aplicarMascaraCep(dadosIniciais.endereco?.cep) || "",
      });
      setTelefones(
        dadosIniciais.telefones?.map((t) => ({
          ...t,
          numero: aplicarMascaraTelefone(t.numero),
        })) || [{ ...telefoneInicial }],
      );
      setEmails(
        dadosIniciais.emails?.map((e) => ({ ...e })) || [{ ...emailInicial }],
      );
    }
  }, [dadosIniciais]);

  //ViaCEP
  const handleCepChange = async (cepComMascara) => {
    const cepLimpo = removerMascaraCep(cepComMascara);
    const credentials = localStorage.getItem("credentials");
    const headers = credentials
      ? { Authorization: `Basic ${credentials}` }
      : {};
    try {
      const response = await fetch(
        `http://localhost:8080/clientes/cep/${cepLimpo}`,
        { headers },
      );
      if (response.ok) {
        const data = await response.json();
        setEndereco((prev) => ({
          ...prev,
          cep: cepComMascara,
          logradouro: data.logradouro || "",
          bairro: data.bairro || "",
          cidade: data.cidade || "",
          uf: data.uf || "",
          complemento: data.complemento || "",
        }));
      }
    } catch (error) {
      console.error("Erro ao consultar CEP:", error);
    }
  };

  const adicionarTelefone = () =>
    setTelefones([...telefones, { ...telefoneInicial }]);
  const removerTelefone = (index) => {
    const nova = telefones.filter((_, i) => i !== index);
    setTelefones(nova.length ? nova : [{ ...telefoneInicial }]);
  };

  const adicionarEmail = () => setEmails([...emails, { ...emailInicial }]);
  const removerEmail = (index) => {
    const nova = emails.filter((_, i) => i !== index);
    setEmails(nova.length ? nova : [{ ...emailInicial }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dados = {
      nome,
      cpf: removerMascaraCpf(cpf),
      endereco: {
        ...endereco,
        cep: removerMascaraCep(endereco.cep),
      },
      telefones: telefones.map((t) => ({
        ...t,
        numero: removerMascaraTelefone(t.numero),
      })),
      emails,
    };
    onSubmit(dados);
  };

  return (
    <form onSubmit={handleSubmit}>
      {erro && <div className="alert alert-danger">{erro}</div>}

      {/* --- Dados Pessoais --- */}
      <div className="row mb-3">
        <div className="col-md-6 mb-3 mb-md-0">
          <label className="form-label fw-semibold">Nome</label>
          <input
            className="form-control"
            placeholder="Digite o nome completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold">CPF</label>
          <input
            className="form-control"
            placeholder="Digite o CPF"
            value={cpf}
            onChange={(e) => {
              const valor = e.target.value.replace(/\D/g, "").slice(0, 11);
              const mascarado =
                valor.length >= 9
                  ? valor.replace(
                      /(\d{3})(\d{3})(\d{3})(\d{1,2})/,
                      "$1.$2.$3-$4",
                    )
                  : valor.length >= 6
                    ? valor.replace(/(\d{3})(\d{3})(\d{1,3})/, "$1.$2.$3")
                    : valor.length >= 3
                      ? valor.replace(/(\d{3})(\d{1,3})/, "$1.$2")
                      : valor;
              setCpf(mascarado);
            }}
            required
          />
        </div>
      </div>

      {/* --- Endereço --- */}
      <h5 className="fw-bold text-primary mt-4 mb-3">Endereço</h5>
      <div className="row mb-3">
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label fw-semibold">CEP</label>
            <input
              className="form-control"
              placeholder="Digite o CEP"
              value={endereco.cep}
              onChange={(e) => {
                const valor = e.target.value.replace(/\D/g, "").slice(0, 8);
                const mascarado =
                  valor.length > 5
                    ? valor.replace(/(\d{5})(\d{1,3})/, "$1-$2")
                    : valor;
                setEndereco((prev) => ({ ...prev, cep: mascarado }));
                if (valor.length === 8) handleCepChange(mascarado);
              }}
              required
              maxLength={9}
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Logradouro</label>
            <input
              className="form-control"
              placeholder="Digite o endereço"
              value={endereco.logradouro}
              onChange={(e) =>
                setEndereco((prev) => ({ ...prev, logradouro: e.target.value }))
              }
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Bairro</label>
            <input
              className="form-control"
              placeholder="Digite o bairro"
              value={endereco.bairro}
              onChange={(e) =>
                setEndereco((prev) => ({ ...prev, bairro: e.target.value }))
              }
              required
            />
          </div>
        </div>

        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label fw-semibold">Cidade</label>
            <input
              className="form-control"
              placeholder="Digite a cidade"
              value={endereco.cidade}
              onChange={(e) =>
                setEndereco((prev) => ({ ...prev, cidade: e.target.value }))
              }
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">UF</label>
            <input
              className="form-control"
              placeholder="UF"
              value={endereco.uf}
              onChange={(e) =>
                setEndereco((prev) => ({ ...prev, uf: e.target.value }))
              }
              required
              maxLength={2}
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Complemento</label>
            <input
              className="form-control"
              placeholder="Complemento (opcional)"
              value={endereco.complemento}
              onChange={(e) =>
                setEndereco((prev) => ({
                  ...prev,
                  complemento: e.target.value,
                }))
              }
            />
          </div>
        </div>
      </div>

      {/* --- Telefones --- */}
      <h5 className="fw-bold text-primary mt-4 mb-3">Telefone</h5>
      <div className="row justify-content-center mb-3">
        <div className="col-md-8">
          {telefones.map((tel, index) => (
            <div key={index} className="row mb-2 align-items-center">
              <div className="col-auto">
                <select
                  className="form-select"
                  value={tel.tipo}
                  onChange={(e) => {
                    const nova = [...telefones];
                    nova[index].tipo = e.target.value;
                    setTelefones(nova);
                  }}
                >
                  <option value="CELULAR">Celular</option>
                  <option value="RESIDENCIAL">Residencial</option>
                  <option value="COMERCIAL">Comercial</option>
                </select>
              </div>
              <div className="col">
                <input
                  className="form-control"
                  placeholder="Digite o telefone"
                  value={tel.numero}
                  onChange={(e) => {
                    const valor = e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 11);
                    let mascarado = "";
                    if (valor.length > 10) {
                      mascarado = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
                    } else if (valor.length > 6) {
                      mascarado = `(${valor.slice(0, 2)}) ${valor.slice(2, 6)}-${valor.slice(6)}`;
                    } else if (valor.length > 2) {
                      mascarado = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
                    } else {
                      mascarado = valor;
                    }
                    const nova = [...telefones];
                    nova[index].numero = mascarado;
                    setTelefones(nova);
                  }}
                />
              </div>
              {telefones.length > 1 && (
                <div className="col-auto">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removerTelefone(index)}
                  >
                    Remover
                  </button>
                </div>
              )}
            </div>
          ))}
          <button
            type="button"
            className="btn btn-sm btn-outline-primary mt-2"
            onClick={adicionarTelefone}
          >
            + Adicionar Telefone
          </button>
        </div>
      </div>

      {/* --- E-mails --- */}
      <h5 className="fw-bold text-primary mt-4 mb-3">E-mail</h5>
      <div className="row justify-content-center mb-3">
        <div className="col-md-8">
          {emails.map((em, index) => (
            <div key={index} className="row mb-2 align-items-center">
              <div className="col">
                <input
                  className="form-control"
                  placeholder="Digite o e-mail"
                  value={em.email}
                  onChange={(e) => {
                    const nova = [...emails];
                    nova[index].email = e.target.value;
                    setEmails(nova);
                  }}
                />
              </div>
              {emails.length > 1 && (
                <div className="col-auto">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removerEmail(index)}
                  >
                    Remover
                  </button>
                </div>
              )}
            </div>
          ))}
          <button
            type="button"
            className="btn btn-sm btn-outline-primary mt-2"
            onClick={adicionarEmail}
          >
            + Adicionar E-mail
          </button>
        </div>
      </div>

      {/* --- Botões --- */}
      <div className="mt-4 text-center">
        <button type="submit" className="btn btn-primary px-5">
          Salvar
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary ms-3 px-4"
          onClick={() => navigate("/clientes")}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};

export default FormCliente;
