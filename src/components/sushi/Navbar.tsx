import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "./Brand";

export const navigation = [
  { id: "inicio", label: "Inicio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "menu", label: "Menú" },
  { id: "galeria", label: "Galería" },
  { id: "reservaciones", label: "Reservaciones" },
  { id: "ubicacion", label: "Ubicación" },
];
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    for (const item of navigation) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return (
    <header className="site-header">
      <div className="site-container flex h-full items-center justify-between gap-6">
        <a href="#inicio" aria-label="Sushi Stop, inicio" onClick={() => setOpen(false)}>
          <Brand />
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-link"
              data-active={active === item.id}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Button asChild variant="restaurant" className="hidden md:inline-flex">
          <a href="#reservaciones">
            RESERVAR MESA <ArrowUpRight />
          </a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav reveal-in lg:hidden"
          aria-label="Navegación móvil"
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="text-sm"
            >
              {item.label}
            </a>
          ))}
          <Button asChild variant="restaurant">
            <a href="#reservaciones" onClick={() => setOpen(false)}>
              RESERVAR MESA <ArrowUpRight />
            </a>
          </Button>
        </nav>
      )}
    </header>
  );
}
