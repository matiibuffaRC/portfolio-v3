import type { MouseEvent } from "react";
import { MoonIcon, SunIcon } from "../icons";

export type ThemeOrigin = { x: number; y: number };

export type HeaderProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  dark: boolean;
  /** Cambia el tema; el origen es el punto desde donde se expande la transición circular */
  toggleTheme: (origin?: ThemeOrigin) => void;
};

export function ThemeButton({ dark, toggleTheme }: Pick<HeaderProps, "dark" | "toggleTheme">) {
  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  return (
    <button
      type="button"
      title={dark ? "Activar modo claro" : "Activar modo oscuro"}
      // Con aria-pressed la etiqueta debe ser fija: el estado lo anuncia "presionado / no presionado"
      aria-label="Modo oscuro"
      aria-pressed={dark}
      onClick={onClick}
      className="relative flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full text-ink transition-colors duration-300 hover:bg-gray-200 dark:text-[#D1D7E0] dark:hover:bg-[#252C34]"
    >
      {/* Los dos íconos se cruzan con un giro al cambiar de tema */}
      <SunIcon
        className={`absolute h-5 w-5 transition-[rotate,scale,opacity] duration-500 ${dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`}
      />
      <MoonIcon
        className={`absolute h-5 w-5 transition-[rotate,scale,opacity] duration-500 ${dark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
      />
    </button>
  );
}

export function MenuButton({
  open,
  setOpen,
}: Pick<HeaderProps, "open" | "setOpen">) {
  return (
    <button
      type="button"
      id="boton-menu"
      aria-label={
        open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
      }
      aria-expanded={open}
      aria-controls="menu-navegacion"
      onClick={() => setOpen(!open)}
      className="relative z-50 h-10 w-10 cursor-pointer rounded-full lg:hidden"
    >
      <span className="absolute left-1/2 top-1/2 block h-5 w-5 -translate-x-1/2 -translate-y-1/2">
      <span
        className={`absolute left-0 h-0.5 w-full bg-black transition-all duration-300 dark:bg-[#D1D7E0] ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-1"}`}
      />
      <span
        className={`absolute left-0 h-0.5 w-full bg-black transition-all duration-300 dark:bg-[#D1D7E0] ${open ? "top-1/2 -translate-y-1/2 opacity-0" : "top-1/2 -translate-y-1/2"}`}
      />
      <span
        className={`absolute left-0 h-0.5 w-full bg-black transition-all duration-300 dark:bg-[#D1D7E0] ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-1"}`}
      />
      </span>
    </button>
  );
}
