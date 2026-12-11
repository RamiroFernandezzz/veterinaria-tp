import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/auth";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setEnviando(true);
    try {
      await login(email, password);
      navigate("/turnos");
    } catch (err: any) {
      setError(err.response?.data?.error || "Error al iniciar sesión");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="auth-card">
      <h2 style={{ marginBottom: "6px" }}>Bienvenido de nuevo</h2>
      <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
        Ingresá con tu cuenta para gestionar tus mascotas y turnos.
      </p>

      {error && <div className="alert-error" style={{ marginTop: "14px" }}>{error}</div>}

      <form onSubmit={handleSubmit} className="form-stack">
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
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={enviando} className="btn btn-primary">
          {enviando ? "Ingresando..." : "Iniciar sesión"}
        </button>
      </form>

      <p style={{ marginTop: "18px", fontSize: "0.9rem", textAlign: "center", color: "var(--text-muted)" }}>
        ¿No tenés cuenta?{" "}
        <Link to="/registro" style={{ color: "var(--primary)", fontWeight: 600 }}>
          Registrate acá
        </Link>
      </p>
    </div>
  );
}