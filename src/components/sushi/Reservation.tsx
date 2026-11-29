import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  MessageCircle,
  Users,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  localToday,
  reservationMessage,
  validateReservation,
  whatsappLink,
  type ReservationData,
  type ReservationErrors,
} from "@/lib/restaurant";

const initial: ReservationData = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  people: "2",
  comments: "",
};
export function Reservation() {
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [summary, setSummary] = useState<ReservationData | null>(null);
  const [today, setToday] = useState("");
  useEffect(() => setToday(localToday()), []);
  const update = (key: keyof ReservationData, value: string) => {
    setData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
    setSummary(null);
  };
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validateReservation(data);
    setErrors(next);
    if (Object.keys(next).length) return;
    setSummary({ ...data });
    window.open(whatsappLink(reservationMessage(data)), "_blank", "noopener,noreferrer");
  };
  const field = (
    key: keyof ReservationData,
    label: string,
    type = "text",
    extra: Record<string, string | number> = {},
  ) => (
    <div>
      <label className="field-label" htmlFor={`reservation-${key}`}>
        {label} *
      </label>
      <input
        id={`reservation-${key}`}
        className="form-input"
        type={type}
        value={data[key]}
        onChange={(e) => update(key, e.target.value)}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `error-${key}` : undefined}
        required
        {...extra}
      />
      {errors[key] && (
        <p id={`error-${key}`} className="field-error">
          {errors[key]}
        </p>
      )}
    </div>
  );
  return (
    <section id="reservaciones" className="section-band reservation-section">
      <div className="site-container grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <p className="eyebrow">UN LUGAR EN NUESTRA MESA</p>
          <h2 className="section-title">
            Reserva tu
            <br />
            <em>experiencia.</em>
          </h2>
          <p className="section-copy mt-6 max-w-sm">
            Una buena compañía, tus sabores favoritos y un momento para disfrutar. Solicita tu mesa
            y te esperamos en Sushi Stop.
          </p>
          <div className="mt-9 space-y-5 text-xs text-muted-foreground">
            <p className="flex items-center gap-3">
              <CalendarDays size={17} className="text-gold" />
              Lunes a domingo
            </p>
            <p className="flex items-center gap-3">
              <Clock size={17} className="text-gold" />
              2:00 p. m. — 10:00 p. m.
            </p>
            <p className="flex items-center gap-3">
              <MessageCircle size={17} className="text-gold" />
              Confirmación directamente por WhatsApp
            </p>
          </div>
          <p className="section-copy mt-9 max-w-sm border-t border-border pt-6">
            Tu solicitud está sujeta a disponibilidad. La reservación será válida únicamente cuando
            el restaurante la confirme.
          </p>
        </div>
        <form
          onSubmit={submit}
          noValidate
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
          aria-label="Solicitud de reservación"
        >
          <div className="sm:col-span-2">
            {field("name", "Nombre completo", "text", {
              autoComplete: "name",
              placeholder: "Tu nombre completo",
            })}
          </div>
          {field("phone", "Número de teléfono", "tel", {
            autoComplete: "tel",
            inputMode: "tel",
            placeholder: "33 1234 5678",
          })}
          {field("email", "Correo electrónico", "email", {
            autoComplete: "email",
            placeholder: "nombre@correo.com",
          })}
          {field("date", "Fecha de reservación", "date", { min: today })}
          <div>
            <label className="field-label" htmlFor="reservation-time">
              Hora de reservación *
            </label>
            <select
              id="reservation-time"
              className="form-input"
              value={data.time}
              onChange={(e) => update("time", e.target.value)}
              required
              aria-invalid={Boolean(errors.time)}
            >
              <option value="">Selecciona una hora</option>
              {Array.from({ length: 17 }, (_, i) => {
                const h = 14 + Math.floor(i / 2);
                const m = i % 2 ? "30" : "00";
                const v = `${h}:${m}`;
                return (
                  <option key={v} value={v}>
                    {h - 12}:{m} p. m.
                  </option>
                );
              })}
            </select>
            {errors.time && <p className="field-error">{errors.time}</p>}
          </div>
          <div className="sm:col-span-2">
            {field("people", "Número de personas", "number", { min: 1, step: 1 })}
          </div>
          <div className="sm:col-span-2">
            <label className="field-label" htmlFor="reservation-comments">
              Comentarios adicionales
            </label>
            <textarea
              id="reservation-comments"
              rows={3}
              className="form-input resize-y"
              placeholder="¿Hay algo que debamos saber?"
              value={data.comments}
              onChange={(e) => update("comments", e.target.value)}
            />
          </div>
          <Button variant="restaurant" size="restaurant" type="submit" className="sm:col-span-2">
            <MessageCircle size={16} /> SOLICITAR POR WHATSAPP <ArrowUpRight />
          </Button>
          <p className="text-center text-[10px] text-muted-foreground sm:col-span-2">
            La solicitud queda pendiente de confirmación del restaurante.
          </p>
          {summary && (
            <div role="status" className="border border-gold/40 p-5 sm:col-span-2">
              <p className="flex items-center gap-2 text-sm text-gold">
                <CheckCircle2 size={18} /> Solicitud preparada, no confirmada
              </p>
              <p className="mt-3 text-xs leading-6 text-muted-foreground">
                {summary.name} · {summary.date} · {summary.time}
                <br />
                <Users className="mr-1 inline" size={13} />
                {summary.people} personas · {summary.phone}
                <br />
                {summary.email}
                {summary.comments && (
                  <>
                    <br />
                    {summary.comments}
                  </>
                )}
              </p>
              <Button asChild variant="link" className="mt-3 h-auto px-0 text-gold">
                <a
                  href={whatsappLink(reservationMessage(summary))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir solicitud en WhatsApp <ArrowUpRight />
                </a>
              </Button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
