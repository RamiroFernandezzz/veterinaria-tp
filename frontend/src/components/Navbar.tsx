import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth";

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🐾 Clínica Veterinaria
      </Link>

      <div className="navbar-links">
        <Link to="/" className="nav-link">
          Servicios
        </Link>

        {usuario ? (
          <>
            <Link to="/mascotas" className="nav-link">
              Mis Mascotas
            </Link>
            <Link to="/turnos" className="nav-link">
              Mis Turnos
            </Link>
            {usuario.rol === "ADMIN" && (
              <Link to="/admin" className="nav-link nav-admin">
                Panel Veterinario
              </Link>
            )}
            <span className="user-pill">
              {usuario.nombre} · {usuario.rol}
            </span>
            <button onClick={handleLogout} className="btn btn-danger btn-sm">
              Salir
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">
              Iniciar sesión
            </Link>
            <Link to="/registro" className="btn btn-primary btn-sm">
              Registrarse
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}