import { Link } from "@tanstack/react-router";
import { ShoppingBag, Heart, Search, Sparkles, ShieldCheck, Menu } from "lucide-react";
import { useCart, useWishlist } from "@/lib/store";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function SiteHeader() {
  const cartCount = useCart((s) => s.items.reduce((a, b) => a + b.qty, 0));
  const wishCount = useWishlist((s) => s.ids.length);
  const [open, setOpen] = useState(false);

  const nav = (
    <>
      <Link to="/" className="hover:text-[var(--gold)] transition-colors">Home</Link>
      <Link to="/shop" className="hover:text-[var(--gold)] transition-colors">Shop</Link>
      <Link to="/recommend" className="hover:text-[var(--gold)] transition-colors flex items-center gap-1">
        <Sparkles className="size-3.5" /> AI Picks
      </Link>
      <Link to="/track" className="hover:text-[var(--gold)] transition-colors">Track Order</Link>
      <Link to="/admin" className="hover:text-[var(--gold)] transition-colors">Admin</Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/85 border-b border-[var(--gold)]/15">
      <div className="hidden md:flex items-center justify-center gap-2 text-[11px] tracking-[0.2em] uppercase text-muted-foreground py-1.5 border-b border-[var(--gold)]/10">
        <ShieldCheck className="size-3 text-[var(--gold)]" /> 100% Authentic · Cash on Delivery · Pakistan-wide
      </div>
      <div className="container mx-auto px-4 h-16 grid grid-cols-[auto_1fr_auto] items-center gap-4">
        <div className="flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="md:hidden p-2 -ml-2"><Menu className="size-5" /></SheetTrigger>
            <SheetContent side="left" className="bg-background border-[var(--gold)]/20">
              <nav className="flex flex-col gap-4 mt-8 text-base" onClick={() => setOpen(false)}>{nav}</nav>
            </SheetContent>
          </Sheet>
          <Link to="/" className="font-display text-2xl tracking-wide">
            <span className="text-gold">Scent</span>Hub
            <span className="ml-1 text-[10px] tracking-[0.3em] text-muted-foreground align-middle">PK</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center justify-center gap-7 text-sm">{nav}</nav>
        <div className="flex items-center gap-1">
          <Link to="/shop" aria-label="Search" className="p-2 hover:text-[var(--gold)]"><Search className="size-5" /></Link>
          <Link to="/wishlist" aria-label="Wishlist" className="p-2 hover:text-[var(--gold)] relative">
            <Heart className="size-5" />
            {wishCount > 0 && <Badge n={wishCount} />}
          </Link>
          <Link to="/cart" aria-label="Cart" className="p-2 hover:text-[var(--gold)] relative">
            <ShoppingBag className="size-5" />
            {cartCount > 0 && <Badge n={cartCount} />}
          </Link>
        </div>
      </div>
    </header>
  );
}

function Badge({ n }: { n: number }) {
  return (
    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-gold-gradient text-[10px] font-bold text-[var(--gold-foreground)] grid place-items-center">
      {n}
    </span>
  );
}
