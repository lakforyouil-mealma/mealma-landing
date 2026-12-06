'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { events } from '@/lib/analytics';
import { dropInBox, preloadBox } from '@/components/studio/boxdrop';
import { FAMILIES, byId, familyLabel } from './shades';
import type { Shade } from './types';

const STORAGE_KEY = 'mealma-studio-bag-v1';
const MAX_PER_ITEM = 10;
const PHONE = '972547778055';

type Items = Record<string, number>;
export interface BagLine {
  shade: Shade;
  qty: number;
}

interface BagValue {
  count: number;
  total: number;
  lines: BagLine[];
  qtyOf: (id: string) => number;
  /** `from`: the pressed button — the shade's bottle hops from it into a MeAlma box that flies into the bag. */
  add: (id: string, from?: Element | null) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
}

const BagContext = createContext<BagValue | null>(null);
const clamp = (n: number) => Math.max(0, Math.min(MAX_PER_ITEM, n));

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Items>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Items;
      const clean: Items = {};
      for (const [id, n] of Object.entries(parsed)) if (byId(id) && Number(n) > 0) clean[id] = clamp(Number(n));
      setItems(clean);
    } catch {}
    setHydrated(true);
    const t = window.setTimeout(preloadBox, 1500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((cur) => {
      const next = { ...cur };
      const n = clamp(qty);
      if (n) next[id] = n;
      else delete next[id];
      return next;
    });
  }, []);

  const add = useCallback((id: string, from?: Element | null) => {
    const s = byId(id);
    if (s) events.cartAdd(s.code, s.family, s.price);
    if (s && from) dropInBox(from, s);
    setItems((cur) => ({ ...cur, [id]: clamp((cur[id] ?? 0) + 1) }));
  }, []);

  const value = useMemo<BagValue>(() => {
    const lines = Object.entries(items).flatMap(([id, qty]) => {
      const shade = byId(id);
      return shade ? [{ shade, qty }] : [];
    });
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.shade.price, 0),
      qtyOf: (id) => items[id] ?? 0,
      add,
      setQty,
      clear: () => setItems({}),
    };
  }, [items, add, setQty]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagValue {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error('useBag must be used inside <BagProvider>');
  return ctx;
}

export function orderHref(lines: BagLine[]): string {
  const parts = ['היי, אשמח להזמין 🤍', ''];
  for (const { slug } of FAMILIES) {
    const mine = lines
      .filter((l) => l.shade.family === slug)
      .sort((a, b) => a.shade.code.localeCompare(b.shade.code, undefined, { numeric: true }));
    if (!mine.length) continue;
    parts.push(familyLabel(slug));
    for (const { shade, qty } of mine) {
      const label = shade.family === 'base-top' ? shade.name : `${shade.code}${shade.name ? ` ${shade.name}` : ''}`;
      parts.push(`• ${label} — ${qty} יח׳`);
    }
    parts.push('');
  }
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.reduce((n, l) => n + l.qty * l.shade.price, 0);
  const items = count === 1 ? 'פריט אחד' : `${count} פריטים`;
  parts.push(`סה״כ: ${items} · ${Math.round(total * 100) / 100} ₪`);
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(parts.join('\n'))}`;
}

export const WHATSAPP_UPDATES = `https://wa.me/${PHONE}?text=${encodeURIComponent(
  'היי, אשמח לקבל עדכון כשיוצאים גוונים חדשים של MeAlma 🤍'
)}`;
