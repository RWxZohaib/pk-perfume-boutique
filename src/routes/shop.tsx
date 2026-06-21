import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useProducts } from "@/lib/store";
import { BRANDS } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export const Route = createFileRoute("/shop")({
  head: () => ({ meta: [{ title: "Shop Perfumes — ScentHub Pakistan" }, { name: "description", content: "Browse authentic branded perfumes by Dior, Chanel, Versace, Tom Ford. Filter by brand, price, condition and gender." }] }),
  component: Shop,
});

const GENDERS = ["men", "women", "unisex"] as const;

function Shop() {
  const products = useProducts((s) => s.products);
  const [q, setQ] = useState("");
  const [brands, setBrands] = useState<string[]>([]);
  const [genders, setGenders] = useState<string[]>([]);
  const [price, setPrice] = useState<[number, number]>([0, 100000]);
  const [maxUsed, setMaxUsed] = useState(100);

  const filtered = useMemo(() => products.filter((p) => {
    const eff = p.discountPrice ?? p.price;
    if (q && !`${p.name} ${p.brand}`.toLowerCase().includes(q.toLowerCase())) return false;
    if (brands.length && !brands.includes(p.brand)) return false;
    if (genders.length && !genders.includes(p.gender)) return false;
    if (eff < price[0] || eff > price[1]) return false;
    if (p.conditionPercent > maxUsed) return false;
    return true;
  }), [products, q, brands, genders, price, maxUsed]);

  const toggle = (arr: string[], v: string, set: (a: string[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-10">
        <div className="text-xs tracking-[0.3em] uppercase text-gold">Collection</div>
        <h1 className="font-display text-5xl mt-1">All Perfumes</h1>
      </header>

      <div className="grid lg:grid-cols-[260px_1fr] gap-10">
        <aside className="space-y-7">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" />
          </div>

          <Filter title="Brand">
            <div className="space-y-2">
              {BRANDS.map((b) => (
                <label key={b} className="flex items-center gap-2 text-sm cursor-pointer">
                  <Checkbox checked={brands.includes(b)} onCheckedChange={() => toggle(brands, b, setBrands)} />
                  {b}
                </label>
              ))}
            </div>
          </Filter>

          <Filter title="Gender">
            <div className="space-y-2">
              {GENDERS.map((g) => (
                <label key={g} className="flex items-center gap-2 text-sm cursor-pointer capitalize">
                  <Checkbox checked={genders.includes(g)} onCheckedChange={() => toggle(genders, g, setGenders)} />
                  {g}
                </label>
              ))}
            </div>
          </Filter>

          <Filter title={`Price: ₨ ${price[0].toLocaleString()} – ₨ ${price[1].toLocaleString()}`}>
            <Slider value={price} onValueChange={(v) => setPrice(v as [number, number])} min={0} max={100000} step={1000} />
          </Filter>

          <Filter title={`Max Used: ${maxUsed}%`}>
            <Slider value={[maxUsed]} onValueChange={(v) => setMaxUsed(v[0])} min={10} max={100} step={5} />
            <p className="text-xs text-muted-foreground mt-2">Lower = more full bottle</p>
          </Filter>

          <Button variant="outlineGold" className="w-full"
            onClick={() => { setQ(""); setBrands([]); setGenders([]); setPrice([0, 100000]); setMaxUsed(100); }}>
            Reset Filters
          </Button>
        </aside>

        <div>
          <div className="text-sm text-muted-foreground mb-4">{filtered.length} perfumes</div>
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">No perfumes match your filters.</div>
          ) : (
            <div className="grid gap-6 grid-cols-2 md:grid-cols-3">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Filter({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs tracking-[0.2em] uppercase text-gold mb-3">{title}</h3>
      {children}
    </div>
  );
}
