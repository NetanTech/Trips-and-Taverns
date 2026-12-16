"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products, type Product } from "../data/products";

export type CartLine = {
  product: Product;
  qty: number;
};

type StoreContextValue = {
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  cart: CartLine[];
  cartCount: number;
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  wishlistProducts: Product[];
  subtotal: number;
  delivery: number;
  tax: number;
};

const StoreContext = createContext<StoreContextValue | null>(null);

const defaultCart: CartLine[] = [
  {
    product:
      products.find((p) => p.id === "mokorotlo-throw") ?? products[0],
    qty: 1,
  },
  {
    product: products.find((p) => p.id === "thaba-throw") ?? products[1],
    qty: 1,
  },
];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartLine[]>(defaultCart);
  const [wishlist, setWishlist] = useState<string[]>([
    "maletsunyane-shawl",
    "senqu-scatter",
    "mokorotlo-throw",
    "thaba-throw",
    "emirena-blanket",
    "pure-argan",
  ]);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const addToCart = useCallback((product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((l) => l.product.id === product.id);
      if (existing) {
        return prev.map((l) =>
          l.product.id === product.id
            ? { ...l, qty: l.qty + qty }
            : l,
        );
      }
      return [...prev, { product, qty }];
    });
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((l) => l.product.id !== id));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setCart((prev) =>
      prev
        .map((l) =>
          l.product.id === id ? { ...l, qty: Math.max(1, qty) } : l,
        )
        .filter((l) => l.qty > 0),
    );
  }, []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }, []);

  const isWishlisted = useCallback(
    (id: string) => wishlist.includes(id),
    [wishlist],
  );

  const wishlistProducts = useMemo(
    () => products.filter((p) => wishlist.includes(p.id)),
    [wishlist],
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, l) => sum + l.product.price * l.qty, 0),
    [cart],
  );
  const delivery = cart.length ? 25000 : 0;
  const tax = Math.round(subtotal * 0.08);
  const cartCount = cart.reduce((n, l) => n + l.qty, 0);

  const value = useMemo(
    () => ({
      cartOpen,
      openCart,
      closeCart,
      cart,
      cartCount,
      addToCart,
      removeFromCart,
      setQty,
      wishlist,
      toggleWishlist,
      isWishlisted,
      wishlistProducts,
      subtotal,
      delivery,
      tax,
    }),
    [
      cartOpen,
      openCart,
      closeCart,
      cart,
      cartCount,
      addToCart,
      removeFromCart,
      setQty,
      wishlist,
      toggleWishlist,
      isWishlisted,
      wishlistProducts,
      subtotal,
      delivery,
      tax,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
