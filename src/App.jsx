import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import ListaClientes from "./pages/ListaClientes";
import ClienteFormPage from "./pages/CadastroCliente";
import Header from "./components/Header";

function PrivateRoute({ children, adminOnly = false }) {
  const { usuario } = useAuth();
  if (!usuario) return <Navigate to="/login" />;
  if (adminOnly && usuario.role !== "ADMIN") return <Navigate to="/clientes" />;

  return (
    <>
      <Header />
      {children}
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/clientes"
        element={
          <PrivateRoute>
            <ListaClientes />
          </PrivateRoute>
        }
      />
      <Route
        path="/clientes/novo"
        element={
          <PrivateRoute adminOnly>
            <ClienteFormPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/clientes/editar/:id"
        element={
          <PrivateRoute adminOnly>
            <ClienteFormPage />
          </PrivateRoute>
        }
      />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;
