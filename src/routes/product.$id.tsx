import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { useProducts, useCart, useWishlist } from "@/lib/store";
import { formatPKR, whatsappLink } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Heart, ShoppingBag, MessageCircle, Truck, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/product/$id")({
  component: ProductDetail,
});

function ProductDetail() {
  const { id } = Route.useParams();
  const product = useProducts((s) => s.products.find((p) => p.id === id));
  const addToCart = useCart((s) => s.add);
  const { ids, toggle } = useWishlist();
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl">Product not found</h1>
        <Link to="/shop" className="text-gold hover:underline mt-4 inline-block">Back to shop</Link>
      </div>
    );
  }

  const price = product.discountPrice ?? product.price;
  const off = product.discountPrice ? Math.round((1 - product.discountPrice / product.price) * 100) : 0;
  const fullness = 100 - product.conditionPercent;
  const wished = ids.includes(product.id);

  const waMsg = `Hi ScentHub! I want to order: ${product.name} (${product.brand}) — ${formatPKR(price)}`;

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/shop" className="text-xs tracking-[0.2em] uppercase text-gold hover:underline">← Back to Shop</Link>

      <div className="grid lg:grid-cols-2 gap-12 mt-6">
        <div>
          <div className="aspect-square rounded-lg overflow-hidden bg-secondary/30 border border-[var(--gold)]/20">
            <img src={product.images[activeImg]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((src, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  className={`size-20 rounded-md overflow-hidden border ${i === activeImg ? "border-[var(--gold)]" : "border-[var(--gold)]/20"}`}>
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="text-xs tracking-[0.3em] uppercase text-gold">{product.brand}</div>
          <h1 className="font-display text-4xl md:text-5xl mt-2">{product.name}</h1>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl text-gold">{formatPKR(price)}</span>
            {product.discountPrice && (
              <>
                <span className="text-lg line-through text-muted-foreground">{formatPKR(product.price)}</span>
                <span className="text-xs px-2 py-1 bg-gold-gradient text-[var(--gold-foreground)] rounded">-{off}%</span>
              </>
            )}
          </div>

          <div className="mt-6 p-4 rounded-lg border border-[var(--gold)]/20 bg-card">
            <div className="flex justify-between text-sm mb-2">
              <span>Bottle Condition</span>
              <span className="text-gold font-medium">{fullness}% Full</span>
            </div>
            <Progress value={fullness} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">Size: {product.sizeMl}ml · Gender: <span className="capitalize">{product.gender}</span> · Stock: {product.stock}</p>
          </div>

          {product.description && (
            <p className="mt-5 text-muted-foreground leading-relaxed">{product.description}</p>
          )}

          {/* Notes pyramid */}
          <div className="mt-7">
            <h3 className="text-xs tracking-[0.2em] uppercase text-gold mb-3">Fragrance Notes</h3>
            <div className="space-y-2">
              {([["Top", product.notes.top], ["Heart", product.notes.middle], ["Base", product.notes.base]] as const).map(([label, list]) => (
                <div key={label} className="flex gap-4 items-baseline border-b border-[var(--gold)]/10 pb-2">
                  <div className="w-16 text-[11px] tracking-[0.2em] uppercase text-muted-foreground">{label}</div>
                  <div className="text-sm">{list.join(" · ")}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="gold" size="lg" onClick={() => { addToCart(product.id); toast.success("Added to cart"); }}>
              <ShoppingBag className="size-4" /> Add to Cart
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <a href={whatsappLink(waMsg)} target="_blank" rel="noreferrer">
                <MessageCircle className="size-4" /> Order on WhatsApp
              </a>
            </Button>
            <Button variant="outlineGold" size="lg" onClick={() => toggle(product.id)}>
              <Heart className={`size-4 ${wished ? "fill-current" : ""}`} />
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground"><Truck className="size-4 text-gold" /> Pakistan-wide delivery</div>
            <div className="flex items-center gap-2 text-muted-foreground"><ShieldCheck className="size-4 text-gold" /> Cash on Delivery</div>
          </div>
        </div>
      </div>
    </div>
  );
}
