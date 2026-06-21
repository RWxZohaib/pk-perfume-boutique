import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart, useProducts } from "@/lib/store";
import { formatPKR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart — ScentHub Pakistan" }] }),
  component: Cart,
});

function Cart() {
  const { items, setQty, remove } = useCart();
  const products = useProducts((s) => s.products);

  const rows = items
    .map((i) => ({ ...i, product: products.find((p) => p.id === i.productId)! }))
    .filter((r) => r.product);

  const subtotal = rows.reduce((a, r) => a + (r.product.discountPrice ?? r.product.price) * r.qty, 0);
  const shipping = subtotal > 0 ? 250 : 0;

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="font-display text-4xl mb-8">Your Cart</h1>

      {rows.length === 0 ? (
        <div className="text-center py-20 border border-[var(--gold)]/15 rounded-lg bg-card">
          <ShoppingBag className="size-12 text-gold mx-auto" />
          <p className="mt-4 text-muted-foreground">Your cart is empty.</p>
          <Button asChild variant="gold" className="mt-6"><Link to="/shop">Continue Shopping</Link></Button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_340px] gap-8">
          <div className="space-y-4">
            {rows.map((r) => {
              const price = r.product.discountPrice ?? r.product.price;
              return (
                <div key={r.productId} className="grid grid-cols-[80px_1fr_auto] gap-4 items-center p-4 border border-[var(--gold)]/15 rounded-lg bg-card">
                  <img src={r.product.images[0]} alt="" className="w-20 h-20 object-cover rounded" />
                  <div className="min-w-0">
                    <div className="text-[11px] tracking-[0.2em] uppercase text-gold">{r.product.brand}</div>
                    <div className="font-display text-lg truncate">{r.product.name}</div>
                    <div className="text-sm text-muted-foreground">{formatPKR(price)} · {r.product.sizeMl}ml</div>
                    <div className="flex items-center gap-2 mt-2">
                      <Button size="icon" variant="outline" className="size-7" onClick={() => setQty(r.productId, r.qty - 1)}><Minus className="size-3" /></Button>
                      <span className="w-8 text-center text-sm">{r.qty}</span>
                      <Button size="icon" variant="outline" className="size-7" onClick={() => setQty(r.productId, r.qty + 1)}><Plus className="size-3" /></Button>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{formatPKR(price * r.qty)}</div>
                    <button onClick={() => remove(r.productId)} className="mt-2 text-xs text-muted-foreground hover:text-destructive inline-flex items-center gap-1">
                      <Trash2 className="size-3" /> Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="h-fit p-6 border border-[var(--gold)]/20 rounded-lg bg-card sticky top-24">
            <h3 className="font-display text-xl mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <Row label="Subtotal" value={formatPKR(subtotal)} />
              <Row label="Shipping" value={formatPKR(shipping)} />
              <div className="border-t border-[var(--gold)]/20 my-2" />
              <Row label="Total" value={formatPKR(subtotal + shipping)} bold />
            </div>
            <Button asChild variant="gold" className="w-full mt-5" size="lg">
              <Link to="/checkout">Proceed to Checkout</Link>
            </Button>
          </aside>
        </div>
      )}
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? "text-base font-display text-gold" : "text-muted-foreground"}`}>
      <span>{label}</span><span>{value}</span>
    </div>
  );
}
