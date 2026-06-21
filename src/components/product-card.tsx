import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/products";
import { formatPKR } from "@/lib/format";
import { useWishlist } from "@/lib/store";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { ids, toggle } = useWishlist();
  const wished = ids.includes(product.id);
  const price = product.discountPrice ?? product.price;
  const off = product.discountPrice
    ? Math.round((1 - product.discountPrice / product.price) * 100)
    : 0;

  return (
    <div className="group relative animate-fade-in">
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="block overflow-hidden rounded-lg border border-[var(--gold)]/15 bg-card hover:border-[var(--gold)]/50 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-gold)]"
      >
        <div className="aspect-[4/5] overflow-hidden bg-secondary/30 relative">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {off > 0 && (
            <span className="absolute top-3 left-3 px-2 py-1 text-[10px] tracking-wider uppercase bg-gold-gradient text-[var(--gold-foreground)] rounded">
              -{off}%
            </span>
          )}
          <span className="absolute bottom-3 left-3 px-2 py-0.5 text-[10px] tracking-wider uppercase bg-background/80 backdrop-blur border border-[var(--gold)]/30 rounded">
            {100 - product.conditionPercent}% Full
          </span>
        </div>
        <div className="p-4">
          <div className="text-[11px] tracking-[0.2em] uppercase text-gold">{product.brand}</div>
          <h3 className="mt-1 font-display text-lg leading-tight truncate">{product.name}</h3>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-semibold">{formatPKR(price)}</span>
            {product.discountPrice && (
              <span className="text-xs line-through text-muted-foreground">{formatPKR(product.price)}</span>
            )}
          </div>
        </div>
      </Link>
      <button
        aria-label="Toggle wishlist"
        onClick={() => toggle(product.id)}
        className={cn(
          "absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur border border-[var(--gold)]/30 hover:scale-110 transition",
          wished && "text-[var(--gold)]",
        )}
      >
        <Heart className={cn("size-4", wished && "fill-current")} />
      </button>
    </div>
  );
}
