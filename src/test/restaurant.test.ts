import { describe, expect, it } from "vitest";
import { products } from "@/data/menu";
import {
  filterProducts,
  formatReservationDate,
  formatReservationTime,
  productMessage,
  restaurant,
  reservationMessage,
  validateReservation,
  whatsappLink,
  type ReservationData,
} from "@/lib/restaurant";

const expectedPrices: [string, number][] = [
  ["Tuna Spicy", 170],
  ["Maguma Roll", 170],
  ["Lemon Roll", 170],
  ["Greñudo", 170],
  ["Ebiroll Especial", 160],
  ["Chivas Especial", 160],
  ["Siake Roll Especial", 160],
  ["Maguro Roll Especial", 160],
  ["Kiurimaki Especial", 110],
  ["Tempura Roll", 120],
  ["Red Roll", 130],
  ["Salmón Loco", 160],
  ["Marino Roll", 160],
  ["Guamuchilito", 130],
  ["Manchego Roll", 130],
  ["Sushineitor", 160],
  ["Philadelphia Empanizado 10 pz", 95],
  ["Bomba Especial 10 pz", 115],
  ["Monchoso 10 pz Grandes", 140],
  ["Empanizado con Ensalada 10 pz", 120],
  ["Chesse Tocino 10 pz", 115],
  ["Guamuchilito 10 pz", 120],
  ["Empanizado de Camarón 10 pz", 90],
  ["3 Quesos 10 pz", 105],
  ["Mar y Tierra 10 pz", 95],
  ["Volcán", 170],
  ["Sushi Pizza", 170],
  ["Salmoncito", 170],
  ["Spicy Ramen con Panceta", 170],
  ["Ramen de Mariscos", 170],
  ["Miso Ramen", 170],
  ["Ramen Mixto", 170],
  ["Tepanyaki Salmón", 170],
  ["Tepanyaki Camarón", 160],
  ["Tepanyaki Atún", 170],
  ["Tepanyaki Arrachera", 160],
  ["Tepanyaki Pollo", 140],
  ["Culichi Stop", 140],
  ["Culichi Especial", 115],
  ["Yakimeshi", 110],
  ["Gohan Especial", 110],
  ["Arroz Culichi", 115],
  ["Alitas Ajo Parmesano", 130],
  ["Alitas Cajun", 130],
  ["Alitas BBQ (10 piezas)", 130],
  ["Alitas Mango Habanero (10 piezas)", 130],
  ["Alitas Búfalo (10 piezas)", 130],
  ["Conito 93", 85],
  ["Ceviche de Mariscos", 85],
  ["Rollito Primavera de Camarón", 25],
  ["Brochetas de Queso Empanizadas", 80],
  ["Primavera Vegetales", 20],
  ["Brochetas de Camarón y Philadelphia Empanizadas", 85],
  ["Giozas de Res", 70],
  ["Conito 94", 85],
  ["Oreo Roll", 40],
  ["Hata Ramune Fresa", 80],
  ["Hata Ramune Dos Moras", 80],
  ["Calpico", 30],
  ["Té de Jazmín", 28],
  ["Helado Frito de Vainilla", 70],
  ["New York Cheese Cake", 70],
];
const valid: ReservationData = {
  name: "Ana López",
  phone: "3346286467",
  email: "ana@example.com",
  date: "2026-12-01",
  time: "14:00",
  people: "2",
  comments: "Mesa para dos",
};

describe("Catálogo proporcionado", () => {
  it("incluye exactamente los 62 productos", () => {
    expect(products).toHaveLength(62);
    expect(new Set(products.map((p) => p.id)).size).toBe(62);
  });
  it.each(expectedPrices)("respeta el precio de %s: $%s MXN", (name, price) => {
    expect(products.find((p) => p.name === name)?.price).toBe(price);
  });
  it("conserva ambas presentaciones de Guamuchilito", () => {
    expect(
      products.filter((p) => p.name.startsWith("Guamuchilito")).map((p) => [p.name, p.price]),
    ).toEqual([
      ["Guamuchilito", 130],
      ["Guamuchilito 10 pz", 120],
    ]);
  });
  it("filtra por categoría y busca nombres e ingredientes sin acentos", () => {
    expect(filterProducts(products, "ramen", "")).toHaveLength(4);
    expect(filterProducts(products, "all", "te de jazmin").map((p) => p.name)).toEqual([
      "Té de Jazmín",
    ]);
    expect(filterProducts(products, "ramen", "panceta").map((p) => p.name)).toEqual([
      "Spicy Ramen con Panceta",
      "Ramen Mixto",
    ]);
    expect(filterProducts(products, "all", "")).toHaveLength(62);
  });
  it("incluye nombre y precio correctos en la consulta al número real", () => {
    const product = products.find((p) => p.name === "Tuna Spicy");
    if (!product) throw new Error("Falta Tuna Spicy");
    const link = new URL(whatsappLink(productMessage(product)));
    expect(link.pathname).toBe("/523346286467");
    expect(link.searchParams.get("text")).toBe(
      "Hola, Sushi Stop. Me interesa conocer la disponibilidad del platillo Tuna Spicy con precio de $170.00. ¿Podrían proporcionarme más información?",
    );
    expect(restaurant.phone).toBe("+52 33 4628 6467");
  });
});
describe("Solicitudes de reservación", () => {
  it("acepta una solicitud con todos los campos principales", () => {
    expect(validateReservation(valid, "2026-11-29")).toEqual({});
  });
  it.each(["name", "phone", "email", "date", "time", "people"] as const)("requiere %s", (key) => {
    expect(validateReservation({ ...valid, [key]: "" }, "2026-11-29")[key]).toBeTruthy();
  });
  it("rechaza correo inválido", () => {
    expect(validateReservation({ ...valid, email: "ana@" }, "2026-11-29").email).toBeTruthy();
  });
  it("acepta teléfonos numéricos y rechaza letras", () => {
    expect(
      validateReservation({ ...valid, phone: "+52 33 4628 6467" }, "2026-11-29").phone,
    ).toBeUndefined();
    expect(validateReservation({ ...valid, phone: "334628abcd" }, "2026-11-29").phone).toBeTruthy();
  });
  it("rechaza días anteriores y permite hoy", () => {
    expect(validateReservation({ ...valid, date: "2026-11-28" }, "2026-11-29").date).toBeTruthy();
    expect(
      validateReservation({ ...valid, date: "2026-11-29" }, "2026-11-29").date,
    ).toBeUndefined();
  });
  it("rechaza fechas inexistentes", () => {
    expect(validateReservation({ ...valid, date: "2026-02-30" }, "2026-01-01").date).toBeTruthy();
  });
  it("acepta los extremos de atención de 14:00 a 22:00", () => {
    expect(validateReservation({ ...valid, time: "14:00" }, "2026-11-29").time).toBeUndefined();
    expect(validateReservation({ ...valid, time: "22:00" }, "2026-11-29").time).toBeUndefined();
  });
  it.each(["13:59", "22:01", "23:00", "14:99"])(
    "rechaza el horario %s fuera de atención",
    (time) => {
      expect(validateReservation({ ...valid, time }, "2026-11-29").time).toBeTruthy();
    },
  );
  it("requiere al menos una persona entera", () => {
    expect(validateReservation({ ...valid, people: "0" }, "2026-11-29").people).toBeTruthy();
    expect(validateReservation({ ...valid, people: "1.5" }, "2026-11-29").people).toBeTruthy();
  });
  it("muestra la fecha y la hora en formato legible para la tarjeta de confirmación", () => {
    expect(formatReservationDate("2026-12-01")).toBe("Martes, 1 de diciembre de 2026");
    expect(formatReservationTime("14:00")).toBe("2:00 p. m.");
    expect(formatReservationTime("22:00")).toBe("10:00 p. m.");
    expect(formatReservationTime("00:30")).toBe("12:30 a. m.");
    expect(formatReservationTime("19:30")).toBe("7:30 p. m.");
  });
  it("prepara todos los datos y mantiene pendiente la confirmación", () => {
    const text = new URL(whatsappLink(reservationMessage(valid))).searchParams.get("text");
    expect(text).toBe(
      "Hola, Sushi Stop. Quisiera solicitar una reservación.\n\nNombre: Ana López\nTeléfono: 3346286467\nCorreo: ana@example.com\nFecha: 2026-12-01\nHora: 14:00\nPersonas: 2\nComentarios: Mesa para dos\n\nQuedo pendiente de su confirmación. ¡Gracias!",
    );
  });
});
