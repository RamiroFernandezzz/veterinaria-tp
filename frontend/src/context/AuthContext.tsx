import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import api from "../api";
import type { Usuario } from "../types";
import { AuthContext } from "./auth";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));
  const [cargando, setCargando] = useState<boolean>(true);

  useEffect(() => {
    async function cargarPerfil() {
      if (!token) {
        setCargando(false);
        return;
      }
      try {
        const { data } = await api.get<Usuario>("/auth/perfil");
        setUsuario(data);
      } catch {
        localStorage.removeItem("token");
        setToken(null);
        setUsuario(null);
      } finally {
        setCargando(false);
      }
    }
    cargarPerfil();
  }, [token]);

  async function login(email: string, password: string) {
    const { data } = await api.post<{ usuario: Usuario; token: string }>("/auth/login", {
      email,
      password,
    });
    localStorage.setItem("token", data.token);
    setToken(data.token);
    setUsuario(data.usuario);
    return data.usuario;
  }

  async function registro(nombre: string, email: string, password: string, telefono?: string) {
    const { data } = await api.post<{ usuario: Usuario; token: string }>("/auth/registro", {
      nombre,
      email,
      password,
      telefono,
    });
    localStorage.setItem("token", data.token);
    setToken(data.token);
    setUsuario(data.usuario);
    return data.usuario;
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, token, cargando, login, registro, logout }}>
      {children}
    </AuthContext.Provider>
  );
}