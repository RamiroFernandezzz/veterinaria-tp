import { DATOS_CLINICA } from "../config/clinica";
import Brand from "./Brand";
import Icon from "./Icon";
import { shell } from "./styles";

const contacto = [
  { icono: "pin", texto: DATOS_CLINICA.direccion },
  { icono: "phone", texto: DATOS_CLINICA.telefono },
  { icono: "clock", texto: DATOS_CLINICA.horarios },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className={`${shell} flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between`}>
        <div>
          <Brand />
          <p className="mt-1 text-sm text-muted">Cuidamos a quienes más querés.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
          {contacto.map(({ icono, texto }) => (
            <span key={icono} className="inline-flex items-center gap-2">
              <span className="text-deep">
                <Icon name={icono} size={16} />
              </span>
              {texto}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
