import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Search, X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  categories,
  categoryImages,
  products,
  type CategoryId,
  type MenuProduct,
} from "@/data/menu";
import { filterProducts, productMessage, whatsappLink } from "@/lib/restaurant";
import especialesCardImage from "@/assets/sushis-especiales-categoria.png";

function ProductCard({ product }: { product: MenuProduct }) {
  return (
    <article className="product-card flex flex-col">
      <div className="relative">
        <img
          src={categoryImages[product.category]}
          alt={`Imagen ilustrativa de ${categories.find((c) => c.id === product.category)?.name}`}
          loading="lazy"
          width={512}
          height={512}
          className="product-image"
        />
        <span className="image-label">Imagen ilustrativa</span>
      </div>
      <div className="product-content">
        <p className="mb-3 text-[9px] uppercase tracking-[1.5px] text-muted-foreground">
          {categories.find((c) => c.id === product.category)?.name}
        </p>
        <div className="flex items-start justify-between gap-3">
          <h3 className="product-name">{product.name}</h3>
          <div className="product-price">
            ${product.price.toFixed(2)}
            <span className="mt-1 block text-right text-[8px] font-normal text-muted-foreground">
              MXN
            </span>
          </div>
        </div>
        <p className="mt-4 mb-5 flex-1 text-xs leading-6 text-muted-foreground">
          {product.description || "Consulta los detalles de esta especialidad con el restaurante."}
        </p>
        <Button asChild variant="consult" className="h-10 w-full px-0 pt-4">
          <a
            href={whatsappLink(productMessage(product))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Consultar ${product.name} por WhatsApp`}
          >
            <span className="flex items-center gap-2">
              <MessageCircle size={14} /> Consultar por WhatsApp
            </span>
            <ArrowUpRight size={14} />
          </a>
        </Button>
      </div>
    </article>
  );
}
export function FoodMenu() {
  const [category, setCategory] = useState<CategoryId | "all">("especiales");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(false);
  const filtered = useMemo(() => filterProducts(products, category, search), [category, search]);
  const visible = expanded || search ? filtered : filtered.slice(0, 6);
  const choose = (id: CategoryId | "all") => {
    setCategory(id);
    setSearch("");
    setExpanded(false);
  };
  return (
    <>
      <section id="categorias" className="section-band border-t border-border bg-deep">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ENCUENTRA TU FAVORITO</p>
              <h2 className="section-title">
                Un mundo de <em>sabores.</em>
              </h2>
            </div>
            <p className="section-copy max-w-xs">
              Del primer bocado al último antojo.
              <br />
              Hay una especialidad para cada momento.
            </p>
          </div>
          <div className="category-scroll">
            {categories.map((c, i) => (
              <article className="category-card" key={c.id}>
                <img
                  src={c.id === "especiales" ? especialesCardImage : categoryImages[c.id]}
                  alt={c.name}
                  loading="lazy"
                  width={512}
                  height={512}
                />
                <div className="category-card-content">
                  <span className="text-[9px] tracking-[2px] text-gold">0{i + 1}</span>
                  <h3>{c.name}</h3>
                  <Button
                    asChild
                    variant="ghost"
                    className="h-auto w-full justify-between p-0 text-[10px] text-foreground"
                  >
                    <a href="#menu" onClick={() => choose(c.id)} aria-label={`Ver ${c.name}`}>
                      VER PLATILLOS <ArrowRight size={14} />
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-2 text-[9px] text-muted-foreground">
            Fotografías ilustrativas de cada categoría; no corresponden a fotografías oficiales del
            restaurante.
          </p>
        </div>
      </section>
      <section id="menu" className="section-band">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PREPARADOS PARA TU ANTOJO</p>
              <h2 className="section-title">
                Nuestro <em>menú.</em>
              </h2>
            </div>
            <label className="search-field">
              <Search size={16} />
              <input
                aria-label="Buscar platillos"
                placeholder="Buscar tu platillo favorito..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-6 shrink-0"
                  onClick={() => setSearch("")}
                  aria-label="Limpiar búsqueda"
                >
                  <X size={13} />
                </Button>
              )}
            </label>
          </div>
          <div className="filter-tabs" role="group" aria-label="Categorías del menú">
            <Button
              variant="ghost"
              className="filter-tab"
              data-active={category === "all"}
              aria-pressed={category === "all"}
              onClick={() => choose("all")}
            >
              VER TODO
            </Button>
            {categories.map((c) => (
              <Button
                key={c.id}
                variant="ghost"
                className="filter-tab"
                data-active={category === c.id}
                aria-pressed={category === c.id}
                onClick={() => choose(c.id)}
              >
                {c.name}
              </Button>
            ))}
          </div>
          <div className="mt-3 mb-6 flex items-center justify-between text-[10px] text-muted-foreground">
            <p aria-live="polite">
              {filtered.length} platillos{" "}
              {category === "all"
                ? "en nuestro menú"
                : `en ${categories.find((c) => c.id === category)?.name.toLowerCase()}`}
            </p>
            <span>Precios en pesos mexicanos</span>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {!filtered.length && (
            <div className="py-16 text-center">
              <Search className="mx-auto mb-4 text-gold" />
              <h3 className="font-display text-3xl">No encontramos ese platillo.</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Prueba con otro nombre o consulta todas las categorías.
              </p>
              <Button variant="restaurantOutline" className="mt-6" onClick={() => choose("all")}>
                VER TODO
              </Button>
            </div>
          )}
          {filtered.length > 6 && !search && (
            <div className="mt-9 text-center">
              <Button
                variant="restaurantOutline"
                size="restaurant"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "MOSTRAR MENOS" : `VER LOS ${filtered.length} PLATILLOS`} <ArrowRight />
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
