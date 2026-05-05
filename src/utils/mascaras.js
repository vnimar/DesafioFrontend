export const aplicarMascaraCpf = (cpf) => {
  if (!cpf || cpf.length !== 11) return cpf;
  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
};

export const removerMascaraCpf = (cpf) => cpf?.replace(/\D/g, "") || "";

export const aplicarMascaraCep = (cep) => {
  if (!cep || cep.length !== 8) return cep;
  return cep.replace(/(\d{5})(\d{3})/, "$1-$2");
};

export const removerMascaraCep = (cep) => cep?.replace(/\D/g, "") || "";

export const aplicarMascaraTelefone = (numero) => {
  if (!numero) return "";
  const digitos = numero.replace(/\D/g, "");
  if (digitos.length === 11) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
  } else if (digitos.length === 10) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
  }
  return numero;
};

export const removerMascaraTelefone = (tel) => tel?.replace(/\D/g, "") || "";
