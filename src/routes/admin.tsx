import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useProducts, useOrders, type Order } from "@/lib/store";
import type { Product } from "@/lib/products";
import { formatPKR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Pencil, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — ScentHub Pakistan" }] }),
  component: Admin,
});

function Admin() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-display text-4xl mb-2">Admin Dashboard</h1>
      <p className="text-muted-foreground text-sm mb-8">Demo admin — changes save to your browser only.</p>
      <Tabs defaultValue="products">
        <TabsList>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
        </TabsList>
        <TabsContent value="products" className="mt-6"><ProductsAdmin /></TabsContent>
        <TabsContent value="orders" className="mt-6"><OrdersAdmin /></TabsContent>
      </Tabs>
    </div>
  );
}

const empty: Product = {
  id: "", name: "", brand: "", price: 0, discountPrice: undefined, conditionPercent: 30, sizeMl: 100,
  gender: "men", notes: { top: [], middle: [], base: [] }, images: [""], stock: 1, moods: [],
};

function ProductsAdmin() {
  const { products, upsert, remove } = useProducts();
  const [editing, setEditing] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);

  function startEdit(p: Product | null) {
    setEditing(p ? { ...p } : { ...empty, id: "p-" + Date.now().toString(36) });
    setOpen(true);
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button variant="gold" onClick={() => startEdit(null)}><Plus className="size-4" /> Add Product</Button>
      </div>
      <div className="border border-[var(--gold)]/15 rounded-lg overflow-hidden bg-card">
        <table className="w-full text-sm">
          <thead className="bg-secondary/40 text-xs uppercase tracking-wider text-gold">
            <tr><th className="p-3 text-left">Product</th><th className="p-3 text-left">Brand</th><th className="p-3 text-right">Price</th><th className="p-3 text-right">Stock</th><th className="p-3"></th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-[var(--gold)]/10">
                <td className="p-3 flex items-center gap-3">
                  <img src={p.images[0]} alt="" className="size-10 rounded object-cover" />
                  <span className="font-medium">{p.name}</span>
                </td>
                <td className="p-3 text-muted-foreground">{p.brand}</td>
                <td className="p-3 text-right">{formatPKR(p.discountPrice ?? p.price)}</td>
                <td className="p-3 text-right">{p.stock}</td>
                <td className="p-3 text-right whitespace-nowrap">
                  <Button variant="ghost" size="icon" onClick={() => startEdit(p)}><Pencil className="size-4" /></Button>
                  <Button variant="ghost" size="icon" onClick={() => { remove(p.id); toast.success("Deleted"); }}><Trash2 className="size-4" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle className="font-display text-2xl">{editing && products.find((p) => p.id === editing.id) ? "Edit" : "Add"} Product</DialogTitle></DialogHeader>
          {editing && (
            <ProductForm
              value={editing}
              onChange={setEditing}
              onSave={() => { upsert(editing); setOpen(false); toast.success("Saved"); }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ProductForm({ value, onChange, onSave }: { value: Product; onChange: (p: Product) => void; onSave: () => void }) {
  const update = (patch: Partial<Product>) => onChange({ ...value, ...patch });
  const updateNotes = (k: "top" | "middle" | "base", v: string) =>
    onChange({ ...value, notes: { ...value.notes, [k]: v.split(",").map((x) => x.trim()).filter(Boolean) } });
  return (
    <div className="space-y-4 pt-2">
      <div className="grid grid-cols-2 gap-3">
        <F label="Name"><Input value={value.name} onChange={(e) => update({ name: e.target.value })} /></F>
        <F label="Brand"><Input value={value.brand} onChange={(e) => update({ brand: e.target.value })} /></F>
        <F label="Price (PKR)"><Input type="number" value={value.price} onChange={(e) => update({ price: +e.target.value })} /></F>
        <F label="Discount Price (optional)"><Input type="number" value={value.discountPrice ?? ""} onChange={(e) => update({ discountPrice: e.target.value ? +e.target.value : undefined })} /></F>
        <F label="Size (ml)"><Input type="number" value={value.sizeMl} onChange={(e) => update({ sizeMl: +e.target.value })} /></F>
        <F label="Stock"><Input type="number" value={value.stock} onChange={(e) => update({ stock: +e.target.value })} /></F>
        <F label="Used %"><Input type="number" value={value.conditionPercent} onChange={(e) => update({ conditionPercent: +e.target.value })} /></F>
        <F label="Gender">
          <Select value={value.gender} onValueChange={(v) => update({ gender: v as Product["gender"] })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="men">Men</SelectItem><SelectItem value="women">Women</SelectItem><SelectItem value="unisex">Unisex</SelectItem>
            </SelectContent>
          </Select>
        </F>
      </div>
      <F label="Image URL"><Input value={value.images[0] ?? ""} onChange={(e) => update({ images: [e.target.value] })} /></F>
      <F label="Top notes (comma separated)"><Input value={value.notes.top.join(", ")} onChange={(e) => updateNotes("top", e.target.value)} /></F>
      <F label="Heart notes"><Input value={value.notes.middle.join(", ")} onChange={(e) => updateNotes("middle", e.target.value)} /></F>
      <F label="Base notes"><Input value={value.notes.base.join(", ")} onChange={(e) => updateNotes("base", e.target.value)} /></F>
      <F label="Description"><Textarea value={value.description ?? ""} onChange={(e) => update({ description: e.target.value })} /></F>
      <Button variant="gold" className="w-full" onClick={onSave}>Save Product</Button>
    </div>
  );
}

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label className="text-xs tracking-[0.15em] uppercase text-gold">{label}</Label>{children}</div>;
}

function OrdersAdmin() {
  const { orders, setStatus } = useOrders();
  if (orders.length === 0) return <div className="text-center py-16 text-muted-foreground border border-[var(--gold)]/15 rounded-lg bg-card">No orders yet.</div>;
  return (
    <div className="space-y-3">
      {orders.map((o) => <OrderRow key={o.id} o={o} setStatus={setStatus} />)}
    </div>
  );
}

function OrderRow({ o, setStatus }: { o: Order; setStatus: (id: string, s: Order["status"]) => void }) {
  return (
    <div className="p-5 border border-[var(--gold)]/20 rounded-lg bg-card grid md:grid-cols-[1fr_auto] gap-4">
      <div>
        <div className="flex items-baseline gap-3">
          <div className="font-display text-xl text-gold">{o.id}</div>
          <div className="text-xs text-muted-foreground">{new Date(o.createdAt).toLocaleString()}</div>
        </div>
        <div className="text-sm mt-1">{o.customer.name} · {o.customer.phone} · {o.customer.city}</div>
        <div className="text-xs text-muted-foreground">{o.customer.address}</div>
        <div className="text-sm mt-2">{o.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}</div>
        <div className="font-medium mt-2">{formatPKR(o.total)} · {o.payment.toUpperCase()}</div>
      </div>
      <Select value={o.status} onValueChange={(v) => setStatus(o.id, v as Order["status"])}>
        <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="confirmed">Confirmed</SelectItem>
          <SelectItem value="shipped">Shipped</SelectItem>
          <SelectItem value="delivered">Delivered</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
