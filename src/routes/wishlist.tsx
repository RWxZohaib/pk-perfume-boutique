import { createFileRoute, Link } from "@tanstack/react-router";
import { useWishlist, useProducts } from "@/lib/store";
import { ProductCard } from "@/components/product-card";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — ScentHub Pakistan" }] }),
  component: Wishlist,
});

function Wishlist() {
  const ids = useWishlist((s) => s.ids);
  const products = useProducts((s) => s.products.filter((p) => ids.includes(p.id)));

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-display text-4xl mb-8">Wishlist</h1>
      {products.length === 0 ? (
        <div className="text-center py-20 border border-[var(--gold)]/15 rounded-lg bg-card">
          <Heart className="size-12 text-gold mx-auto" />
          <p className="mt-4 text-muted-foreground">No favorites yet.</p>
          <Button asChild variant="gold" className="mt-6"><Link to="/shop">Browse Perfumes</Link></Button>
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
