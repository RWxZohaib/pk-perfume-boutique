import { create } from "zustand";
import { persist } from "zustand/middleware";
import { seedProducts, type Product } from "@/lib/products";

interface CartItem { productId: string; qty: number }
interface CartState {
  items: CartItem[];
  add: (id: string, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
}
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (id, qty = 1) =>
        set((s) => {
          const ex = s.items.find((i) => i.productId === id);
          return ex
            ? { items: s.items.map((i) => i.productId === id ? { ...i, qty: i.qty + qty } : i) }
            : { items: [...s.items, { productId: id, qty }] };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.productId !== id) })),
      setQty: (id, qty) =>
        set((s) => ({ items: s.items.map((i) => i.productId === id ? { ...i, qty: Math.max(1, qty) } : i) })),
      clear: () => set({ items: [] }),
    }),
    { name: "scenthub-cart" },
  ),
);

interface WishlistState {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
}
export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id],
        })),
      has: (id) => get().ids.includes(id),
    }),
    { name: "scenthub-wishlist" },
  ),
);

interface ProductsState {
  products: Product[];
  upsert: (p: Product) => void;
  remove: (id: string) => void;
}
export const useProducts = create<ProductsState>()(
  persist(
    (set) => ({
      products: seedProducts,
      upsert: (p) =>
        set((s) => {
          const i = s.products.findIndex((x) => x.id === p.id);
          if (i === -1) return { products: [p, ...s.products] };
          const copy = [...s.products];
          copy[i] = p;
          return { products: copy };
        }),
      remove: (id) => set((s) => ({ products: s.products.filter((p) => p.id !== id) })),
    }),
    { name: "scenthub-products", version: 1 },
  ),
);

export interface Order {
  id: string;
  createdAt: number;
  customer: { name: string; phone: string; address: string; city: string };
  items: { productId: string; name: string; qty: number; price: number }[];
  total: number;
  payment: "cod" | "online";
  status: "pending" | "confirmed" | "shipped" | "delivered";
}
interface OrdersState {
  orders: Order[];
  add: (o: Order) => void;
  setStatus: (id: string, status: Order["status"]) => void;
}
export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      add: (o) => set((s) => ({ orders: [o, ...s.orders] })),
      setStatus: (id, status) =>
        set((s) => ({ orders: s.orders.map((o) => o.id === id ? { ...o, status } : o) })),
    }),
    { name: "scenthub-orders" },
  ),
);
