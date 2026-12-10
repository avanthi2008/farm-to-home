"use client";

import React, {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { resolveCategorySlug, type CategorySlug } from "@/data/products";

export interface CartItem {
  key: string; // `${productId}__${size}`
  productId: string;
  categorySlug: CategorySlug;
  size: string;
  quantity: number;
  image: string;
}

interface CartContextValue {
  items: CartItem[];
  hydrated: boolean;
  totalQuantity: number;
  addItem: (item: Omit<CartItem, "key">) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "farm_to_home_cart_v1";
const CART_CHANGE_EVENT = "farm_to_home_cart_change";

const CartContext = createContext<CartContextValue | null>(null);

function normalizeCartItem(raw: unknown): CartItem | null {
  if (!raw || typeof raw !== "object") return null;
  const it = raw as Record<string, unknown>;
  if (
    typeof it.productId !== "string" ||
    typeof it.size !== "string" ||
    typeof it.quantity !== "number" ||
    it.quantity <= 0
  ) {
    return null;
  }

  const migratedSlug =
    resolveCategorySlug(
      typeof it.categorySlug === "string" ? it.categorySlug : it.productId
    ) ?? "round-banana-leaf-plates";
  const migratedProductId =
    resolveCategorySlug(it.productId) ?? migratedSlug;

  const rawImage = typeof it.image === "string" ? it.image : "/images/products/round-plate.webp";
  const migratedImage = rawImage
    .replace("leaf-sheet-", "single-side-banana-leaf-")
    .replace(/\.png$/, ".webp");

  return {
    key: `${migratedProductId}__${it.size}`,
    productId: migratedProductId,
    categorySlug: migratedSlug,
    size: it.size,
    quantity: Math.floor(it.quantity),
    image: migratedImage,
  };
}

function readCartFromStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(normalizeCartItem)
      .filter((it): it is CartItem => it !== null);
  } catch {
    return [];
  }
}

function writeCartToStorage(items: CartItem[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(CART_CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function subscribeCart(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_CHANGE_EVENT, callback);
  };
}

function getCartSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getCartServerSnapshot(): string {
  return "[]";
}

const emptySubscribe = () => () => {};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const rawCart = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot
  );

  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const items = useMemo<CartItem[]>(() => {
    try {
      const parsed = JSON.parse(rawCart);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .map(normalizeCartItem)
        .filter((it): it is CartItem => it !== null);
    } catch {
      return [];
    }
  }, [rawCart]);

  const addItem = (incoming: Omit<CartItem, "key">) => {
    const key = `${incoming.productId}__${incoming.size}`;
    const qtyToAdd = Math.max(1, Math.floor(incoming.quantity));
    const current = readCartFromStorage();
    const existing = current.find((i) => i.key === key);
    const next = existing
      ? current.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + qtyToAdd } : i
        )
      : [...current, { ...incoming, key, quantity: qtyToAdd }];
    writeCartToStorage(next);
  };

  const updateQuantity = (key: string, quantity: number) => {
    const current = readCartFromStorage();
    const next =
      quantity <= 0
        ? current.filter((i) => i.key !== key)
        : current.map((i) =>
            i.key === key ? { ...i, quantity: Math.floor(quantity) } : i
          );
    writeCartToStorage(next);
  };

  const removeItem = (key: string) => {
    const current = readCartFromStorage();
    writeCartToStorage(current.filter((i) => i.key !== key));
  };

  const clearCart = () => {
    writeCartToStorage([]);
  };

  const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        hydrated,
        totalQuantity,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
