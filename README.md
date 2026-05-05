# 🎨 Desafio Frontend – Cadastro de Clientes

Interface moderna e responsiva para o sistema de cadastro de clientes, desenvolvida com React e integrada à API REST do desafio backend.

## 🚀 Tecnologias Utilizadas

- **React 19** (com Vite)
- **React Router DOM** (v6) – navegação e proteção de rotas
- **Axios** – requisições HTTP com interceptors
- **Bootstrap 5** – estilização responsiva e componentes modernos
- **CSS customizado** – estilos complementares
- **Context API** – gerenciamento de autenticação
- **Máscaras customizadas** para CPF, CEP e telefone
- **Integração com ViaCEP** via API backend

## ✨ Funcionalidades

- **Autenticação** com dois perfis (admin e usuário padrão)
- **Login** estilizado com feedback visual
- **Listagem** de clientes com máscaras aplicadas
- **Cadastro** e **edição** unificados em um único formulário inteligente
- **Exclusão** com modal de confirmação elegante (não usa `window.confirm`)
- **Preenchimento automático** de endereço ao digitar o CEP (consulta o backend)
- **Máscaras dinâmicas** para CPF, CEP e telefone conforme o tipo
- **Adição/remoção dinâmica** de múltiplos telefones e e-mails
- **Controle de acesso**: botões de ação (editar, excluir, novo) visíveis apenas para admin
- **Tratamento de erros**: mensagens do backend exibidas no formulário sem `alert`
- **Troca de perfil** rápida com botão **Sair** e novo login

## 🖥️ Como Executar

### Pré‑requisitos
- **Node.js** (v18 ou superior) e npm

### Instalação
```bash
# Clone o repositório
git clone https://github.com/vnimar/DesafioFrontend.git
cd DesafioFrontend

# Instale as dependências
npm install

# Execute o servidor de desenvolvimento
npm run dev
```

## Link para o Back-end
https://github.com/vnimar/DesafioBack-end
