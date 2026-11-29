import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  UtensilsCrossed,
  ChefHat,
  Heart,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/sushi/Navbar";
import { FoodMenu } from "@/components/sushi/Menu";
import { Reservation } from "@/components/sushi/Reservation";
import { Footer } from "@/components/sushi/Footer";
import { categoryImages } from "@/data/menu";
import { restaurant, whatsappLink } from "@/lib/restaurant";
import hero from "@/assets/sushi-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sushi Stop | Sushi, ramen y sabor japonés en Guadalajara" },
      {
        name: "description",
        content:
          "Explora los 62 platillos de Sushi Stop: sushi, ramen, tepanyaki y más. Precios en MXN, reservaciones por WhatsApp y ubicación en Guadalajara.",
      },
      { property: "og:title", content: "Sushi Stop | Una experiencia japonesa en cada bocado" },
      {
        property: "og:description",
        content:
          "Conoce nuestro menú completo y solicita tu mesa. Av. Justo Corro 2152, Guadalajara. Todos los días de 2 a 10 p. m.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const gallery = [
  { image: categoryImages.especiales, title: "Rollos especiales" },
  { image: categoryImages.ramen, title: "Ramen" },
  { image: categoryImages.tepanyaki, title: "Tepanyaki" },
  { image: categoryImages.empanizados, title: "Sushi empanizado" },
  { image: categoryImages.arroces, title: "Yakimeshi" },
  { image: categoryImages.alitas, title: "Alitas" },
  { image: categoryImages.bebidas, title: "Bebidas japonesas" },
  { image: categoryImages.postres, title: "Un final dulce" },
  { image: categoryImages.entradas, title: "Entradas" },
];
function Index() {
  return (
    <>
      <Navbar />
      <main>
        <section id="inicio" className="hero">
          <img
            src={hero}
            alt="Selección ilustrativa de sushi con salmón, aguacate y camarón tempura"
            width={1920}
            height={1024}
            fetchPriority="high"
            className="hero-photo"
          />
          <div className="site-container hero-content reveal-in">
            <p className="eyebrow">COCINA JAPONESA · GUADALAJARA</p>
            <h1 className="hero-title">
              SUSHI <span>STOP</span>
            </h1>
            <p className="hero-tagline">
              Una experiencia japonesa
              <br />
              en cada bocado.
            </p>
            <p className="hero-copy">
              Descubre una combinación de sabores, ingredientes y preparaciones que convierten cada
              visita en una experiencia gastronómica especial.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="restaurant" size="restaurant">
                <a href="#menu">
                  EXPLORAR MENÚ <ArrowRight />
                </a>
              </Button>
              <Button asChild variant="restaurantOutline" size="restaurant">
                <a href="#reservaciones">
                  RESERVAR MESA <ArrowUpRight />
                </a>
              </Button>
            </div>
            <div className="mt-9 flex items-center gap-2 text-[10px] text-muted-foreground">
              <MapPin size={13} className="text-gold" /> Guadalajara, Jalisco{" "}
              <span className="mx-2 text-border">|</span>
              <Clock size={13} className="text-gold" /> Todos los días · 2 a 10 p. m.
            </div>
          </div>
          <div className="hero-annotation">El arte de un buen bocado.</div>
          <div className="hero-bottom">
            <div className="site-container flex items-center justify-between">
              <a
                href="#nosotros"
                className="flex items-center gap-3 text-[8px] tracking-[2px] text-muted-foreground"
              >
                <ArrowDown size={15} className="text-gold" /> DESCUBRE SUSHI STOP
              </a>
              <p className="hidden text-[8px] text-muted-foreground sm:block">
                Fotografía ilustrativa
              </p>
            </div>
          </div>
        </section>
        <section id="nosotros" className="section-band">
          <div className="site-container grid items-center gap-12 md:grid-cols-2 lg:gap-20">
            <div className="relative">
              <img
                src={categoryImages.especiales}
                alt="Rollos de sushi con atún y aguacate, imagen ilustrativa"
                width={512}
                height={512}
                loading="lazy"
                className="about-photo"
              />
              <span className="image-label">Imagen ilustrativa</span>
            </div>
            <div>
              <p className="eyebrow">BIENVENIDO A SUSHI STOP</p>
              <h2 className="section-title">
                Más que sushi,
                <br />
                <em>una experiencia de sabor.</em>
              </h2>
              <p className="section-copy mt-6">
                Sushi Stop es un establecimiento gastronómico ubicado en Guadalajara, Jalisco, donde
                puedes disfrutar de diferentes opciones de comida japonesa. Su propuesta incluye
                sushi, ramen, tepanyaki y una variedad de especialidades, acompañadas de bebidas y
                postres para complementar cada experiencia.
              </p>
              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-border pt-6">
                {[
                  { icon: UtensilsCrossed, label: "Variedad gastronómica" },
                  { icon: ChefHat, label: "Especialidades japonesas" },
                  { icon: Heart, label: "Un espacio para disfrutar buenos sabores" },
                ].map((f) => (
                  <div key={f.label}>
                    <f.icon className="mb-3 text-gold" size={21} strokeWidth={1.3} />
                    <p className="text-[10px] leading-5 text-muted-foreground">{f.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <FoodMenu />
        <section id="galeria" className="section-band border-t border-border bg-deep">
          <div className="site-container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">UNA MIRADA A NUESTROS SABORES</p>
                <h2 className="section-title">
                  El antojo empieza <em>aquí.</em>
                </h2>
              </div>
              <p className="section-copy max-w-xs">
                Texturas, colores y combinaciones
                <br />
                que despiertan tus sentidos.
              </p>
            </div>
            <div className="gallery-grid">
              {gallery.map((g) => (
                <figure className="gallery-item" key={g.title}>
                  <img
                    src={g.image}
                    alt={`${g.title}, fotografía ilustrativa`}
                    width={512}
                    height={512}
                    loading="lazy"
                  />
                  <figcaption className="gallery-caption">{g.title}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-5 text-[10px] text-muted-foreground">
              Galería ilustrativa. Las presentaciones reales pueden variar.
            </p>
          </div>
        </section>
        <Reservation />
        <section id="ubicacion" className="section-band">
          <div className="site-container grid items-center gap-12 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="eyebrow">GUADALAJARA, JALISCO</p>
              <h2 className="section-title">Visítanos.</h2>
              <p className="mt-5 font-display text-2xl text-gold">Sushi Stop</p>
              <div className="mt-7 space-y-6">
                <div className="flex gap-4">
                  <MapPin size={19} className="shrink-0 text-gold" />
                  <p className="section-copy max-w-xs">{restaurant.address}</p>
                </div>
                <div className="flex gap-4">
                  <Clock size={19} className="shrink-0 text-gold" />
                  <p className="section-copy">
                    Lunes a domingo
                    <br />
                    2:00 p. m. a 10:00 p. m.
                  </p>
                </div>
                <a href="tel:+523346286467" className="flex items-center gap-4 text-sm">
                  <Phone size={18} className="text-gold" />
                  {restaurant.phone}
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="restaurant" size="restaurant">
                  <a href={restaurant.maps} target="_blank" rel="noopener noreferrer">
                    CÓMO LLEGAR <ArrowUpRight />
                  </a>
                </Button>
                <Button asChild variant="restaurantOutline" size="restaurant">
                  <a href="tel:+523346286467">
                    <Phone /> LLAMAR AHORA
                  </a>
                </Button>
              </div>
              <Button asChild variant="link" className="mt-4 px-0 text-gold">
                <a
                  href={whatsappLink("Hola, Sushi Stop. Me gustaría contactar con el restaurante.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle /> Contactar por WhatsApp <ArrowUpRight />
                </a>
              </Button>
            </div>
            <iframe
              className="contact-map"
              title="Ubicación de Sushi Stop en Av. Justo Corro 2152, Guadalajara"
              src="https://maps.google.com/maps?q=Av.%20Justo%20Corro%202152%2C%20Sutaj%2C%20Guadalajara%2C%20Jalisco&t=&z=16&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      </main>
      <Footer />
      <Button
        asChild
        variant="whatsapp"
        size="icon"
        className="whatsapp-float size-13 rounded-full"
        title="Contactar por WhatsApp"
      >
        <a
          href={whatsappLink("Hola, Sushi Stop. Me gustaría recibir más información.")}
          aria-label="Contactar por WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="size-6" />
        </a>
      </Button>
    </>
  );
}
