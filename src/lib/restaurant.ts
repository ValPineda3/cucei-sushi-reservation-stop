import type { MenuProduct } from "@/data/menu";

export const restaurant = {
  name: "Sushi Stop",
  phone: "+52 33 4628 6467",
  whatsapp: "523346286467",
  address: "Av. Justo Corro 2152, Sutaj, 44840 Guadalajara, Jalisco, México.",
  maps: "https://www.google.com/maps/search/?api=1&query=Av.+Justo+Corro+2152+Sutaj+44840+Guadalajara+Jalisco+Mexico",
};
export function whatsappLink(message: string) {
  return `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(message)}`;
}
export function productMessage(product: MenuProduct) {
  return `Hola, Sushi Stop. Me interesa conocer la disponibilidad del platillo ${product.name} con precio de $${product.price.toFixed(2)}. ¿Podrían proporcionarme más información?`;
}
export function filterProducts(products: MenuProduct[], category: string, search: string) {
  const normalize = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const term = normalize(search.trim());
  return products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      normalize(`${p.name} ${p.description}`).includes(term),
  );
}
export interface ReservationData {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  people: string;
  comments: string;
}
export type ReservationErrors = Partial<Record<keyof ReservationData, string>>;
export function localToday(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Mexico_City",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
export function validateReservation(
  data: ReservationData,
  today = localToday(),
): ReservationErrors {
  const errors: ReservationErrors = {};
  if (!data.name.trim()) errors.name = "Ingresa tu nombre completo.";
  if (!/^\+?[\d\s()-]{10,20}$/.test(data.phone) || data.phone.replace(/\D/g, "").length < 10)
    errors.phone = "Ingresa un teléfono válido de al menos 10 dígitos.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Ingresa un correo electrónico válido.";
  const parsedDate = new Date(`${data.date}T12:00:00Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== data.date ||
    data.date < today
  )
    errors.date = "Elige una fecha de hoy en adelante.";
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(data.time) || data.time < "14:00" || data.time > "22:00")
    errors.time = "El horario disponible es de 2:00 p. m. a 10:00 p. m.";
  if (
    !/^\d+$/.test(data.people) ||
    Number(data.people) < 1 ||
    !Number.isSafeInteger(Number(data.people))
  )
    errors.people = "Indica el número de personas (mínimo 1).";
  return errors;
}
export function reservationMessage(data: ReservationData) {
  return `Hola, Sushi Stop. Quisiera solicitar una reservación.\n\nNombre: ${data.name}\nTeléfono: ${data.phone}\nCorreo: ${data.email}\nFecha: ${data.date}\nHora: ${data.time}\nPersonas: ${data.people}\nComentarios: ${data.comments.trim() || "Sin comentarios"}\n\nQuedo pendiente de su confirmación. ¡Gracias!`;
}
export function formatReservationDate(date: string) {
  const parsed = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  const text = new Intl.DateTimeFormat("es-MX", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
  return text.charAt(0).toUpperCase() + text.slice(1);
}
export function formatReservationTime(time: string) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  if (!match) return time;
  const hour = Number(match[1]);
  const suffix = hour >= 12 ? "p. m." : "a. m.";
  const display = hour % 12 === 0 ? 12 : hour % 12;
  return `${display}:${match[2]} ${suffix}`;
}
