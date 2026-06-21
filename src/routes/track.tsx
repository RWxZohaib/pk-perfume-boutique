import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useOrders } from "@/lib/store";
import { formatPKR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Package, Search } from "lucide-react";

export const Route = createFileRoute("/track")({
  head: () => ({ meta: [{ title: "Track Your Order — ScentHub Pakistan" }] }),
  component: Track,
});

const STEPS = ["pending", "confirmed", "shipped", "delivered"] as const;

function Track() {
  const orders = useOrders((s) => s.orders);
  const [q, setQ] = useState("");
  const order = q ? orders.find((o) => o.id.toLowerCase() === q.trim().toLowerCase()) : null;

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <div className="text-center">
        <Package className="size-10 text-gold mx-auto" />
        <h1 className="font-display text-4xl mt-3">Track Your Order</h1>
        <p className="text-muted-foreground mt-2">Enter your order ID (e.g. SH-XXXXXX)</p>
      </div>

      <div className="mt-8 flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="SH-..." value={q} onChange={(e) => setQ(e.target.value)} className="pl-9 uppercase" />
        </div>
        <Button variant="gold">Track</Button>
      </div>

      {q && !order && (
        <div className="mt-8 text-center text-muted-foreground p-8 border border-[var(--gold)]/15 rounded-lg bg-card">
          No order found with that ID.
        </div>
      )}

      {order && (
        <div className="mt-8 p-6 border border-[var(--gold)]/20 rounded-lg bg-card animate-fade-in">
          <div className="flex justify-between mb-6">
            <div>
              <div className="text-xs tracking-[0.2em] uppercase text-gold">Order</div>
              <div className="font-display text-xl">{order.id}</div>
            </div>
            <div className="text-right">
              <div className="text-xs tracking-[0.2em] uppercase text-gold">Total</div>
              <div className="font-display text-xl">{formatPKR(order.total)}</div>
            </div>
          </div>

          <div className="relative flex justify-between mb-8">
            {STEPS.map((s, i) => {
              const done = STEPS.indexOf(order.status) >= i;
              return (
                <div key={s} className="flex flex-col items-center flex-1 z-10">
                  <div className={`size-9 rounded-full grid place-items-center border-2 ${done ? "bg-gold-gradient border-transparent text-[var(--gold-foreground)]" : "border-[var(--gold)]/30 bg-background text-muted-foreground"}`}>
                    {i + 1}
                  </div>
                  <div className={`text-[11px] mt-2 uppercase tracking-wider ${done ? "text-gold" : "text-muted-foreground"}`}>{s}</div>
                </div>
              );
            })}
            <div className="absolute top-4 left-0 right-0 h-0.5 bg-[var(--gold)]/20 -z-0" />
          </div>

          <div className="space-y-1 text-sm text-muted-foreground">
            <div><span className="text-foreground">{order.customer.name}</span> · {order.customer.phone}</div>
            <div>{order.customer.address}, {order.customer.city}</div>
            <div className="pt-3 border-t border-[var(--gold)]/15 mt-3">
              {order.items.map((i) => <div key={i.productId}>{i.name} × {i.qty}</div>)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
