import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/auth";

export default function RegistroPage() {
  const { registro } = useAuth();
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setEnviando(true);
    try {
      await registro(nombre, email, password, telefono);
      navigate("/mascotas");
    } catch (err: any) {
      setError(err.response?.data?.error || "Error al registrarse");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="auth-card">
      <h2 style={{ marginBottom: "6px" }}>Crear cuenta</h2>
      <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
        Registrate para cargar tus mascotas y solicitar turnos online.
      </p>

      {error && <div className="alert-error" style={{ marginTop: "14px" }}>{error}</div>}

      <form onSubmit={handleSubmit} className="form-stack">
        <input
          className="input"
          type="text"
          placeholder="Nombre completo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          className="input"
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="input"
          type="text"
          placeholder="Teléfono (opcional)"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
        />
        <input
          className="input"
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={enviando} className="btn btn-primary">
          {enviando ? "Creando cuenta..." : "Registrarme"}
        </button>
      </form>

      <p style={{ marginTop: "18px", fontSize: "0.9rem", textAlign: "center", color: "var(--text-muted)" }}>
        ¿Ya tenés cuenta?{" "}
        <Link to="/login" style={{ color: "var(--primary)", fontWeight: 600 }}>
          Iniciá sesión
        </Link>
      </p>
    </div>
  );
}