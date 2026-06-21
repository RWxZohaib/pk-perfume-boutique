import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useCart, useProducts, useOrders } from "@/lib/store";
import { formatPKR, PK_CITIES } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — ScentHub Pakistan" }] }),
  component: Checkout,
});

function Checkout() {
  const { items, clear } = useCart();
  const products = useProducts((s) => s.products);
  const addOrder = useOrders((s) => s.add);
  const nav = useNavigate();

  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "Lahore", payment: "cod" as "cod" | "online" });
  const [placed, setPlaced] = useState<string | null>(null);

  const rows = items.map((i) => ({ ...i, product: products.find((p) => p.id === i.productId)! })).filter((r) => r.product);
  const subtotal = rows.reduce((a, r) => a + (r.product.discountPrice ?? r.product.price) * r.qty, 0);
  const shipping = 250;
  const total = subtotal + shipping;

  function place(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) { toast.error("Please fill all fields"); return; }
    if (rows.length === 0) { toast.error("Your cart is empty"); return; }
    const id = "SH-" + Date.now().toString(36).toUpperCase();
    addOrder({
      id, createdAt: Date.now(),
      customer: { name: form.name, phone: form.phone, address: form.address, city: form.city },
      items: rows.map((r) => ({ productId: r.productId, name: r.product.name, qty: r.qty, price: r.product.discountPrice ?? r.product.price })),
      total, payment: form.payment, status: "pending",
    });
    clear();
    setPlaced(id);
  }

  if (placed) {
    return (
      <div className="container mx-auto px-4 py-20 max-w-xl text-center">
        <CheckCircle2 className="size-16 text-gold mx-auto" />
        <h1 className="font-display text-4xl mt-4">Order Placed!</h1>
        <p className="text-muted-foreground mt-2">Your order ID is</p>
        <div className="font-display text-2xl text-gold mt-1">{placed}</div>
        <p className="text-sm text-muted-foreground mt-6 max-w-md mx-auto">
          We'll call to confirm shortly. Pay cash on delivery when your perfume arrives.
        </p>
        <div className="flex gap-3 justify-center mt-8">
          <Button variant="outlineGold" onClick={() => nav({ to: "/track" })}>Track Order</Button>
          <Button variant="gold" onClick={() => nav({ to: "/shop" })}>Continue Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="font-display text-4xl mb-8">Checkout</h1>
      <form onSubmit={place} className="grid lg:grid-cols-[1fr_340px] gap-8">
        <div className="space-y-5 p-6 border border-[var(--gold)]/20 rounded-lg bg-card">
          <Field label="Full Name"><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></Field>
          <Field label="Phone (e.g. 03XX XXXXXXX)"><Input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required /></Field>
          <Field label="Address"><Textarea rows={3} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required /></Field>
          <Field label="City">
            <Select value={form.city} onValueChange={(v) => setForm({ ...form, city: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{PK_CITIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
          <Field label="Payment Method">
            <RadioGroup value={form.payment} onValueChange={(v) => setForm({ ...form, payment: v as "cod" | "online" })} className="space-y-2">
              <label className="flex items-center gap-3 p-3 border border-[var(--gold)]/30 rounded-md cursor-pointer hover:border-[var(--gold)]">
                <RadioGroupItem value="cod" /> <div>
                  <div className="font-medium">Cash on Delivery</div>
                  <div className="text-xs text-muted-foreground">Pay when your order arrives</div>
                </div>
              </label>
              <label className="flex items-center gap-3 p-3 border border-[var(--gold)]/20 rounded-md cursor-pointer opacity-60">
                <RadioGroupItem value="online" disabled /> <div>
                  <div className="font-medium">Online Payment</div>
                  <div className="text-xs text-muted-foreground">Coming soon (JazzCash / Easypaisa)</div>
                </div>
              </label>
            </RadioGroup>
          </Field>
        </div>

        <aside className="h-fit p-6 border border-[var(--gold)]/20 rounded-lg bg-card sticky top-24">
          <h3 className="font-display text-xl mb-4">Summary</h3>
          <div className="space-y-2 text-sm max-h-64 overflow-y-auto mb-3">
            {rows.map((r) => (
              <div key={r.productId} className="flex justify-between gap-2">
                <span className="truncate text-muted-foreground">{r.product.name} × {r.qty}</span>
                <span>{formatPKR((r.product.discountPrice ?? r.product.price) * r.qty)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-[var(--gold)]/20 pt-3 space-y-1.5 text-sm">
            <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>{formatPKR(subtotal)}</span></div>
            <div className="flex justify-between text-muted-foreground"><span>Shipping</span><span>{formatPKR(shipping)}</span></div>
            <div className="flex justify-between font-display text-lg text-gold pt-2"><span>Total</span><span>{formatPKR(total)}</span></div>
          </div>
          <Button type="submit" variant="gold" size="lg" className="w-full mt-5">Place Order</Button>
        </aside>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs tracking-[0.2em] uppercase text-gold">{label}</Label>
      {children}
    </div>
  );
}
