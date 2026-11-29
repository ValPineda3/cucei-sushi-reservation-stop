import { useEffect, useState, type FormEvent } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  MessageCircle,
  Send,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  formatReservationDate,
  formatReservationTime,
  localToday,
  validateReservation,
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
  };
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validateReservation(data);
    setErrors(next);
    if (Object.keys(next).length) return;
    setSummary({ ...data });
  };
  const startOver = () => {
    setSummary(null);
    setData(initial);
    setErrors({});
  };
  const errorCount = Object.keys(errors).filter((k) => errors[k as keyof ReservationErrors]).length;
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
              Confirmación directa con el restaurante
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
          {errorCount > 0 && (
            <p role="alert" className="field-error sm:col-span-2">
              Revisa {errorCount === 1 ? "el campo marcado" : `los ${errorCount} campos marcados`}
              para poder enviar tu solicitud.
            </p>
          )}
          <Button variant="restaurant" size="restaurant" type="submit" className="sm:col-span-2">
            <Send size={16} /> ENVIAR SOLICITUD
          </Button>
          <p className="text-center text-[10px] text-muted-foreground sm:col-span-2">
            La solicitud queda pendiente de confirmación del restaurante.
          </p>
        </form>
      </div>
      <Dialog open={Boolean(summary)} onOpenChange={(open) => !open && startOver()}>
        <DialogContent className="reservation-modal">
          <DialogHeader className="items-center text-center">
            <span className="modal-check" aria-hidden="true">
              <CheckCircle2 size={24} />
            </span>
            <p className="eyebrow">SOLICITUD REGISTRADA</p>
            <DialogTitle className="modal-title">
              Gracias, {summary?.name.trim().split(/\s+/)[0] || "por tu solicitud"}.
            </DialogTitle>
            <DialogDescription className="modal-note">
              Tuvimos tu solicitud. Queda pendiente de confirmación del restaurante, que verificará
              la disponibilidad de la mesa.
            </DialogDescription>
          </DialogHeader>
          <dl className="summary-grid">
            <div className="summary-wide">
              <dt>Nombre</dt>
              <dd>{summary?.name}</dd>
            </div>
            <div className="summary-wide">
              <dt>Fecha</dt>
              <dd>{summary ? formatReservationDate(summary.date) : ""}</dd>
            </div>
            <div>
              <dt>Personas</dt>
              <dd>
                <Users className="mr-1 inline text-gold" size={13} aria-hidden="true" />
                {summary?.people}
              </dd>
            </div>
            <div>
              <dt>Hora</dt>
              <dd>{summary ? formatReservationTime(summary.time) : ""}</dd>
            </div>
          </dl>
          <p className="summary-extra">
            {summary?.phone} · {summary?.email}
            {summary?.comments.trim() ? (
              <>
                <br />
                Comentarios: {summary.comments.trim()}
              </>
            ) : null}
          </p>
          <Button variant="restaurant" size="restaurant" className="w-full" onClick={startOver}>
            NUEVA RESERVACIÓN
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  );
}
