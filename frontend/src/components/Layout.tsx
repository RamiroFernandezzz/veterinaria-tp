import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { shell } from "./styles";

const titulos: Record<string, string> = {
  "/": "Inicio",
  "/servicios": "Servicios",
  "/login": "Iniciá sesión",
  "/registro": "Registro",
  "/mascotas": "Mis Mascotas",
  "/turnos": "Mis Turnos",
  "/admin": "Panel Veterinario",
};

export default function Layout() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const primeraCarga = useRef(true);

  useEffect(() => {
    document.documentElement.lang = "es-AR";
    document.title = `${titulos[pathname] ?? "Página no encontrada"} | Clínica Veterinaria`;
    // Al cambiar de pantalla: foco al contenido (lectores de pantalla) y scroll arriba.
    if (primeraCarga.current) {
      primeraCarga.current = false;
      return;
    }
    main.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main
        ref={main}
        tabIndex={-1}
        className={`grow scroll-mt-[72px] outline-none ${pathname === "/" ? "" : `${shell} py-8 sm:py-11`}`}
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
