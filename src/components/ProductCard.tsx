import { Product, getWhatsAppProductUrl } from "@/lib/products";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
  onSelect?: (product: Product) => void;
}

const ProductCard = ({ product, onSelect }: ProductCardProps) => (
  <div
    className="group cursor-pointer bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-all duration-300"
    onClick={() => onSelect?.(product)}
  >
    <div className="aspect-square overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
    </div>
    <div className="p-4">
      <h3 className="font-serif text-lg font-semibold text-foreground">{product.name}</h3>
      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
      <div className="flex items-center justify-between mt-3">
        {product.price && <span className="text-accent font-semibold">{product.price}</span>}
        <Button
          size="sm"
          variant="outline"
          className="ml-auto gap-1.5 text-xs"
          onClick={(e) => {
            e.stopPropagation();
            window.open(getWhatsAppProductUrl(product.name), "_blank");
          }}
        >
          <MessageCircle size={14} />
          Consultar
        </Button>
      </div>
    </div>
  </div>
);

export default ProductCard;
