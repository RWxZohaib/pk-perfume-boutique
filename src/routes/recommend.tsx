import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useProducts } from "@/lib/store";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Sparkles, Heart, Wind, Flame, Briefcase } from "lucide-react";

export const Route = createFileRoute("/recommend")({
  head: () => ({ meta: [{ title: "AI Perfume Recommendations — ScentHub Pakistan" }, { name: "description", content: "Get perfume picks tailored to your mood — romantic, fresh, strong or office." }] }),
  component: Recommend,
});

const MOODS = [
  { id: "romantic", label: "Romantic", icon: Heart, desc: "Sweet, warm, intimate" },
  { id: "fresh", label: "Fresh", icon: Wind, desc: "Citrus, aquatic, clean" },
  { id: "strong", label: "Strong", icon: Flame, desc: "Bold, spicy, projecting" },
  { id: "office", label: "Office", icon: Briefcase, desc: "Clean, professional, subtle" },
] as const;

function Recommend() {
  const products = useProducts((s) => s.products);
  const [mood, setMood] = useState<string | null>(null);

  const picks = mood ? products.filter((p) => p.moods.includes(mood as never)).slice(0, 6) : [];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center max-w-2xl mx-auto">
        <Sparkles className="size-10 text-gold mx-auto" />
        <h1 className="font-display text-5xl mt-4">Find Your Scent</h1>
        <p className="text-muted-foreground mt-3">Tell us your mood and we'll match you with the right perfumes from our collection.</p>
      </div>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
        {MOODS.map((m) => {
          const Icon = m.icon;
          const active = mood === m.id;
          return (
            <button key={m.id} onClick={() => setMood(m.id)}
              className={`p-6 rounded-lg border text-left transition-all hover:-translate-y-1 ${active ? "border-[var(--gold)] bg-gold-gradient text-[var(--gold-foreground)] shadow-[var(--shadow-gold)]" : "border-[var(--gold)]/20 bg-card hover:border-[var(--gold)]/50"}`}>
              <Icon className="size-6" />
              <div className="font-display text-xl mt-3">{m.label}</div>
              <div className={`text-xs mt-1 ${active ? "opacity-80" : "text-muted-foreground"}`}>{m.desc}</div>
            </button>
          );
        })}
      </div>

      {mood && (
        <div className="mt-16 animate-fade-in">
          <h2 className="font-display text-3xl mb-6">Your <span className="text-gold capitalize">{mood}</span> Picks</h2>
          {picks.length === 0 ? (
            <p className="text-muted-foreground">No matches right now — check back soon.</p>
          ) : (
            <div className="grid gap-6 grid-cols-2 md:grid-cols-3">
              {picks.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
