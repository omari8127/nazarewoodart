import { useState } from "react";
import { products, categories, Product, ProductCategory } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import FadeInSection from "@/components/FadeInSection";
import { cn } from "@/lib/utils";

const Catalogo = () => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("todos");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filtered = activeCategory === "todos"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <>
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <FadeInSection>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-center text-foreground">
              Nuestro Catálogo
            </h1>
            <p className="text-muted-foreground text-center mt-3 max-w-lg mx-auto">
              Explora nuestra colección de piezas artesanales en madera.
            </p>
          </FadeInSection>

          {/* Filters */}
          <FadeInSection>
            <div className="flex flex-wrap justify-center gap-2 mt-10">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={cn(
                    "px-5 py-2 rounded-full text-sm font-medium transition-all",
                    activeCategory === cat.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </FadeInSection>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
            {filtered.map((product, i) => (
              <FadeInSection key={product.id} delay={i * 0.05}>
                <ProductCard product={product} onSelect={setSelectedProduct} />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <ProductModal product={selectedProduct} open={!!selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
};

export default Catalogo;
