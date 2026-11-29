import { useState } from "react";
import { Pencil, Check, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "./Brand";
import { navigation } from "./Navbar";
import { restaurant, whatsappLink } from "@/lib/restaurant";
import cucei from "@/assets/cucei.png.asset.json";

export function Footer() {
  const [editing, setEditing] = useState(false);
  const [academic, setAcademic] = useState({
    student: "Pineda Jimenez Valeria Monserrat",
    subject: "Desarrollo de aplicaciones web en la nube",
    teacher: "Zeus Emanuel Cobian Gutierrez",
    calendar: "2026B",
  });
  const fields = [
    { key: "student", label: "Alumna" },
    { key: "subject", label: "Materia" },
    { key: "teacher", label: "Profesor" },
    { key: "calendar", label: "Calendario" },
  ] as const;
  return (
    <footer className="bg-deep pt-14">
      <div className="site-container">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <a href="#inicio" aria-label="Sushi Stop, volver al inicio">
              <Brand />
            </a>
            <p className="section-copy mt-5 max-w-xs">Una experiencia japonesa en cada bocado.</p>
            <Button asChild variant="link" className="mt-3 px-0 text-gold">
              <a
                href={whatsappLink("Hola, Sushi Stop. Me gustaría recibir más información.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Hablemos por WhatsApp <ArrowUpRight />
              </a>
            </Button>
          </div>
          <div>
            <h3 className="mb-5 text-xs font-semibold">ENCUÉNTRANOS</h3>
            <p className="section-copy">
              {restaurant.address}
              <br />
              <a href="tel:+523346286467">{restaurant.phone}</a>
              <br />
              Lunes a domingo · 2:00 p. m. a 10:00 p. m.
            </p>
          </div>
          <div>
            <h3 className="mb-5 text-xs font-semibold">EXPLORA SUSHI STOP</h3>
            <div className="grid grid-cols-2 gap-4">
              {navigation.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  className="text-xs text-muted-foreground hover:text-gold"
                >
                  {n.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-border py-7">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={cucei.url}
                alt="Logotipo oficial de CUCEI"
                width={554}
                height={554}
                loading="lazy"
                className="size-16 shrink-0 rounded-full object-contain"
              />
              <div>
                <p className="text-[10px] uppercase tracking-[1.5px] text-gold">
                  Proyecto académico · CUCEI
                </p>
                <p className="mt-2 text-[10px] text-muted-foreground">
                  Centro Universitario de Ciencias Exactas e Ingenierías
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label={editing ? "Terminar edición académica" : "Editar datos académicos"}
              title={editing ? "Terminar edición" : "Editar datos académicos"}
              onClick={() => setEditing(!editing)}
            >
              {editing ? <Check size={16} /> : <Pencil size={16} />}
            </Button>
          </div>
          <div className="academic-grid">
            {fields.map((f) => (
              <div key={f.key}>
                {editing ? (
                  <>
                    <label htmlFor={`academic-${f.key}`} className="field-label">
                      {f.label}
                    </label>
                    <input
                      id={`academic-${f.key}`}
                      className="form-input"
                      value={academic[f.key]}
                      onChange={(e) => setAcademic({ ...academic, [f.key]: e.target.value })}
                    />
                  </>
                ) : (
                  <p className="text-[10px] text-muted-foreground">
                    <span className="text-foreground">{f.label}:</span>{" "}
                    {academic[f.key] || "Pendiente de proporcionar"}
                  </p>
                )}
              </div>
            ))}
          </div>
          {editing && (
            <p className="mt-4 text-[10px] text-muted-foreground">
              Los cambios de esta vista son temporales. Los datos definitivos se incorporarán cuando
              los proporciones.
            </p>
          )}
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-border py-5 text-[9px] text-muted-foreground">
          <p>© Sushi Stop · Guadalajara, Jalisco</p>
          <p>Fotografías gastronómicas ilustrativas.</p>
        </div>
      </div>
    </footer>
  );
}
