import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth";
import Brand from "./Brand";
import Icon from "./Icon";
import { shell } from "./styles";
import { ActionLink, Button } from "./UI";

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  // El menú móvil queda abierto solo en la ruta donde se abrió: al navegar se cierra solo.
  const [abiertoEn, setAbiertoEn] = useState<string | null>(null);
  const abierto = abiertoEn === pathname;
  const cerrar = () => setAbiertoEn(null);

  const esAdmin = usuario?.rol === "ADMIN";
  const items: [string, string][] = [
    ["/servicios", "Servicios"],
    ["/mascotas", "Mis Mascotas"],
    ["/turnos", "Mis Turnos"],
    ...(esAdmin ? ([["/admin", "Panel Veterinario"]] as [string, string][]) : []),
  ];

  const links = items.map(([to, nombre]) => (
    <NavLink
      key={to}
      to={to}
      onClick={cerrar}
      className={({ isActive }) =>
        `flex min-h-11 items-center rounded-lg px-2.5 text-sm font-semibold whitespace-nowrap hover:bg-teal-50 hover:text-deep ${
          isActive ? "bg-teal-50 text-deep" : "text-muted"
        }`
      }
    >
      {nombre}
    </NavLink>
  ));

  function handleSalir() {
    cerrar();
    logout();
    navigate("/");
  }

  const acciones = usuario ? (
    <>
      <span className="w-fit max-w-full rounded-full bg-teal-50 px-3 py-2 text-sm font-semibold text-deep">
        {usuario.nombre} · {usuario.rol}
      </span>
      <Button variant="secondary" onClick={handleSalir}>
        Salir
      </Button>
    </>
  ) : (
    <>
      <ActionLink to="/login" variant="white" onClick={cerrar}>
        Iniciar sesión
      </ActionLink>
      <ActionLink to="/registro" onClick={cerrar}>
        Registrarse
      </ActionLink>
    </>
  );

  // El panel veterinario agrega un link más: el menú de escritorio aparece en pantallas más anchas.
  const escritorio = esAdmin ? "lg:flex" : "md:flex";
  const soloMovil = esAdmin ? "lg:hidden" : "md:hidden";

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className={`${shell} flex min-h-[70px] items-center justify-between gap-2`}>
        <Brand />
        <nav aria-label="Navegación principal" className={`hidden items-center gap-1 ${escritorio}`}>
          {links}
        </nav>
        <div className={`hidden items-center gap-2 ${escritorio}`}>{acciones}</div>
        <button
          type="button"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          aria-controls="mobile-nav"
          onClick={() => setAbiertoEn(abierto ? null : pathname)}
          className={`grid size-11 place-items-center rounded-lg hover:bg-teal-50 ${soloMovil}`}
        >
          <Icon name={abierto ? "close" : "menu"} />
        </button>
      </div>
      <div id="mobile-nav" hidden={!abierto} className={`border-t border-line ${soloMovil}`}>
        <div className={`${shell} grid gap-3 py-3`}>
          <nav aria-label="Navegación móvil" className="grid">
            {links}
          </nav>
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">{acciones}</div>
        </div>
      </div>
    </header>
  );
}
