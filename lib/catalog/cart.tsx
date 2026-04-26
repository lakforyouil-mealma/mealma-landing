'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Family, Sku } from './types';
import { getSku } from './data';

const STORAGE_KEY = 'mealma-cart-v1';
export const MAX_PER_ITEM = 10;

type CartKey = `${Family}:${string}`;
type CartState = Record<CartKey, number>;

interface CartContextValue {
  items: CartState;
  totalItems: number;
  totalPrice: number;
  qtyOf: (family: Family, code: string) => number;
  add: (family: Family, code: string) => void;
  remove: (family: Family, code: string) => void;
  setQty: (family: Family, code: string, qty: number) => void;
  clear: () => void;
  lines: { sku: Sku; qty: number }[];
}

const CartContext = createContext<CartContextValue | null>(null);

const keyOf = (family: Family, code: string): CartKey => `${family}:${code}`;
const clamp = (n: number) => Math.max(0, Math.min(MAX_PER_ITEM, n));

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartState>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartState;
        const cleaned: CartState = {};
        for (const [k, v] of Object.entries(parsed)) {
          const n = Number(v);
          if (Number.isFinite(n) && n > 0) cleaned[k as CartKey] = clamp(n);
        }
        setItems(cleaned);
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items, hydrated]);

  const setQty = useCallback((family: Family, code: string, qty: number) => {
    setItems((cur) => {
      const next = { ...cur };
      const k = keyOf(family, code);
      const c = clamp(qty);
      if (c <= 0) delete next[k];
      else next[k] = c;
      return next;
    });
  }, []);

  const add = useCallback(
    (family: Family, code: string) =>
      setItems((cur) => {
        const k = keyOf(family, code);
        const next = clamp((cur[k] ?? 0) + 1);
        if (next === cur[k]) return cur;
        return { ...cur, [k]: next };
      }),
    []
  );

  const remove = useCallback(
    (family: Family, code: string) =>
      setItems((cur) => {
        const k = keyOf(family, code);
        const cur_v = cur[k] ?? 0;
        if (cur_v <= 0) return cur;
        const next = { ...cur };
        if (cur_v - 1 <= 0) delete next[k];
        else next[k] = cur_v - 1;
        return next;
      }),
    []
  );

  const qtyOf = useCallback(
    (family: Family, code: string) => items[keyOf(family, code)] ?? 0,
    [items]
  );

  const clear = useCallback(() => setItems({}), []);

  const lines = useMemo(() => {
    const out: { sku: Sku; qty: number }[] = [];
    for (const [k, qty] of Object.entries(items)) {
      const [family, code] = k.split(':') as [Family, string];
      const sku = getSku(code, family);
      if (sku && qty > 0) out.push({ sku, qty });
    }
    return out;
  }, [items]);

  const totalItems = useMemo(
    () => lines.reduce((sum, l) => sum + l.qty, 0),
    [lines]
  );

  const totalPrice = useMemo(
    () => lines.reduce((sum, l) => sum + l.qty * l.sku.price, 0),
    [lines]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      totalPrice,
      qtyOf,
      add,
      remove,
      setQty,
      clear,
      lines,
    }),
    [items, totalItems, totalPrice, qtyOf, add, remove, setQty, clear, lines]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
