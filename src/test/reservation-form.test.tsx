import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Reservation } from "@/components/sushi/Reservation";
import { formatReservationDate, localToday, type ReservationData } from "@/lib/restaurant";

const filled: ReservationData = {
  name: "Ana López",
  phone: "3346286467",
  email: "ana@example.com",
  date: localToday(),
  time: "19:00",
  people: "4",
  comments: "Mesa junto a la ventana",
};

function setFields(data: ReservationData) {
  fireEvent.change(screen.getByLabelText(/Nombre completo/), { target: { value: data.name } });
  fireEvent.change(screen.getByLabelText(/Número de teléfono/), { target: { value: data.phone } });
  fireEvent.change(screen.getByLabelText(/Correo electrónico/), { target: { value: data.email } });
  fireEvent.change(screen.getByLabelText(/Fecha de reservación/), { target: { value: data.date } });
  fireEvent.change(screen.getByLabelText(/Hora de reservación/), { target: { value: data.time } });
  fireEvent.change(screen.getByLabelText(/Número de personas/), {
    target: { value: data.people },
  });
  fireEvent.change(screen.getByLabelText(/Comentarios adicionales/), {
    target: { value: data.comments },
  });
}

function submitForm() {
  fireEvent.click(screen.getByRole("button", { name: /enviar solicitud/i }));
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Formulario de reservación", () => {
  it("no abre ni redirige a WhatsApp al enviar una solicitud válida", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<Reservation />);
    setFields(filled);
    submitForm();

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(open).not.toHaveBeenCalled();
    expect(within(screen.getByRole("dialog")).queryByRole("link")).toBeNull();
    expect(document.querySelector('a[href*="wa.me"]')).toBeNull();
  });

  it("muestra en la misma pantalla el resumen con nombre, fecha, hora y personas", () => {
    vi.spyOn(window, "open").mockImplementation(() => null);
    render(<Reservation />);
    setFields(filled);
    submitForm();

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("Ana López")).toBeInTheDocument();
    expect(within(dialog).getByText(formatReservationDate(filled.date))).toBeInTheDocument();
    expect(within(dialog).getByText("7:00 p. m.")).toBeInTheDocument();
    expect(within(dialog).getByText("4")).toBeInTheDocument();
    expect(within(dialog).getByText(/pendiente de confirmación/i)).toBeInTheDocument();
  });

  it("'Nueva reservación' cierra la tarjeta y deja el formulario vacío", () => {
    vi.spyOn(window, "open").mockImplementation(() => null);
    render(<Reservation />);
    setFields(filled);
    submitForm();

    fireEvent.click(screen.getByRole("button", { name: /nueva reservaci/i }));

    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByLabelText(/Nombre completo/)).toHaveValue("");
    expect(screen.getByLabelText(/Correo electrónico/)).toHaveValue("");
    expect(screen.getByLabelText(/Comentarios adicionales/)).toHaveValue("");
  });

  it("muestra los campos faltantes y no abre la tarjeta si están vacíos", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<Reservation />);
    submitForm();

    expect(screen.queryByRole("dialog")).toBeNull();
    expect(open).not.toHaveBeenCalled();
    expect(screen.getByText("Ingresa tu nombre completo.")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(/Revisa .* campos marcados/);
  });
});
