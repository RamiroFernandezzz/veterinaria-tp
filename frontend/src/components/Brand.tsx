import { Link } from "react-router-dom";
import Icon from "./Icon";

export default function Brand() {
  return (
    <Link
      to="/"
      className="inline-flex min-h-11 w-fit items-center gap-2.5 rounded-lg text-sm font-extrabold tracking-tight text-ink phone:text-base"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-deep text-white">
        <Icon name="paw" size={22} />
      </span>
      Clínica Veterinaria
    </Link>
  );
}
