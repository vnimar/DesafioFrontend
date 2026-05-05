import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px",
        background: "#f0f0f0",
      }}
    >
      <strong>
        {usuario?.username} ({usuario?.role})
      </strong>
      <button onClick={handleLogout}>Sair</button>
    </div>
  );
};

export default Header;
