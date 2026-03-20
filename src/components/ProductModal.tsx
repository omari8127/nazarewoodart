import { Product, getWhatsAppProductUrl } from "@/lib/products";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

interface ProductModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}

const ProductModal = ({ product, open, onClose }: ProductModalProps) => {
  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-square">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="p-6 flex flex-col justify-between">
            <div>
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl">{product.name}</DialogTitle>
                <DialogDescription className="mt-3 text-muted-foreground leading-relaxed">
                  {product.description}
                </DialogDescription>
              </DialogHeader>
              {product.price && (
                <p className="mt-4 text-2xl font-semibold text-accent">{product.price}</p>
              )}
            </div>
            <Button
              className="mt-6 w-full gap-2"
              onClick={() => window.open(getWhatsAppProductUrl(product.name), "_blank")}
            >
              <MessageCircle size={18} />
              Consultar por WhatsApp
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductModal;
