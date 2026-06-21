import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Mail, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[var(--gold)]/15 bg-card/40">
      <div className="container mx-auto px-4 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <h3 className="font-display text-2xl"><span className="text-gold">Scent</span>Hub PK</h3>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Authentic branded perfumes — lightly used, half used and almost new — at honest Pakistani prices.
          </p>
        </div>
        <div>
          <h4 className="text-sm tracking-[0.2em] uppercase text-gold mb-3">Shop</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/shop" className="hover:text-foreground">All Perfumes</Link></li>
            <li><Link to="/shop" className="hover:text-foreground">Men</Link></li>
            <li><Link to="/shop" className="hover:text-foreground">Women</Link></li>
            <li><Link to="/shop" className="hover:text-foreground">Unisex</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm tracking-[0.2em] uppercase text-gold mb-3">Help</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/track" className="hover:text-foreground">Track Order</Link></li>
            <li><Link to="/recommend" className="hover:text-foreground">AI Recommendations</Link></li>
            <li>Cash on Delivery</li>
            <li>Pakistan-wide Shipping</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm tracking-[0.2em] uppercase text-gold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="size-4 text-gold" /> +92 300 1234567</li>
            <li className="flex items-center gap-2"><Mail className="size-4 text-gold" /> hello@scenthub.pk</li>
            <li className="flex items-center gap-3 pt-2">
              <Instagram className="size-4 hover:text-gold cursor-pointer" />
              <Facebook className="size-4 hover:text-gold cursor-pointer" />
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--gold)]/10 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} ScentHub Pakistan. All rights reserved.
      </div>
    </footer>
  );
}
