import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-perfume.jpg";
import collectionImg from "@/assets/collection.jpg";
import { useProducts } from "@/lib/store";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Truck, BadgeCheck, Sparkles, Star } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ScentHub Pakistan — Authentic Branded Perfumes" },
      { name: "description", content: "Lightly used and almost-new luxury perfumes — Dior, Chanel, Versace, Tom Ford. Cash on Delivery across Pakistan." },
    ],
  }),
  component: Home,
});

function Home() {
  const products = useProducts((s) => s.products);
  const featured = products.filter((p) => p.featured).slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img src={heroImg} alt="" width={1600} height={1024} className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative container mx-auto px-4 py-28 md:py-40">
          <div className="max-w-2xl animate-fade-in">
            <div className="text-xs tracking-[0.35em] uppercase text-gold mb-4">ScentHub Pakistan</div>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.05]">
              Luxury Perfumes,<br />
              <span className="text-gold italic">Honestly Priced.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-lg">
              Authentic Dior, Chanel, Versace, Tom Ford and more — lightly used and almost new, at a fraction of retail. Cash on Delivery, Pakistan-wide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="lg"><Link to="/shop">Shop Collection</Link></Button>
              <Button asChild variant="outlineGold" size="lg">
                <Link to="/recommend"><Sparkles className="size-4" /> Find My Scent</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-6 md:grid-cols-4">
          {[
            { i: ShieldCheck, t: "100% Authentic", d: "Every bottle hand-verified before listing." },
            { i: BadgeCheck, t: "Honest Condition", d: "Exact usage % shown — no surprises." },
            { i: Truck, t: "Fast Pakistan Delivery", d: "2–4 day shipping nationwide." },
            { i: Star, t: "Cash on Delivery", d: "Pay only when it arrives." },
          ].map(({ i: Icon, t, d }) => (
            <div key={t} className="rounded-lg border border-[var(--gold)]/15 bg-card p-6 hover:border-[var(--gold)]/40 transition-colors">
              <Icon className="size-6 text-gold" />
              <h3 className="mt-4 font-display text-xl">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container mx-auto px-4 py-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-gold">Featured</div>
            <h2 className="font-display text-4xl mt-1">Discounted This Week</h2>
          </div>
          <Link to="/shop" className="text-sm text-gold hover:underline">View all →</Link>
        </div>
        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Categories banner */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { g: "men", label: "For Him" },
            { g: "women", label: "For Her" },
            { g: "unisex", label: "Unisex" },
          ].map((c) => (
            <Link
              key={c.g}
              to="/shop"
              className="group relative overflow-hidden rounded-lg aspect-[4/3] border border-[var(--gold)]/20"
            >
              <img src={collectionImg} alt={c.label} loading="lazy" width={1200} height={800}
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <div className="text-xs tracking-[0.3em] uppercase text-gold">Shop</div>
                  <div className="font-display text-3xl mt-1">{c.label}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="text-xs tracking-[0.3em] uppercase text-gold">Reviews</div>
          <h2 className="font-display text-4xl mt-1">Loved Across Pakistan</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "Ayesha — Lahore", q: "Got Sauvage at half price, sealed condition. Delivery in 2 days. Will buy again!" },
            { n: "Hamza — Karachi", q: "Best place for original perfumes. Bleu de Chanel smelled exactly like the tester I tried at mall." },
            { n: "Sana — Islamabad", q: "Honest about usage percentage, COD worked perfectly. Genuine seller." },
          ].map((r) => (
            <div key={r.n} className="rounded-lg border border-[var(--gold)]/15 bg-card p-6">
              <div className="flex text-gold gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" />)}
              </div>
              <p className="text-sm text-muted-foreground italic">"{r.q}"</p>
              <div className="mt-4 text-xs tracking-wider uppercase text-gold">{r.n}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
