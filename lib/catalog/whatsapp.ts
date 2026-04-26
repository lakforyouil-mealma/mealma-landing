import type { Family, Sku } from './types';
import { familyName } from './data';

const PHONE = '972547778055';

const FAMILY_EMOJI: Record<Family, string> = {
  'gel-color': '🎨',
  'color-rubber-base': '💅',
  'base-top': '✨',
  polygel: '🤍',
};

interface Line {
  sku: Sku;
  qty: number;
}

const labelOf = (sku: Sku) => sku.label ?? `#${sku.code}`;

function groupByFamily(lines: Line[]) {
  const map = new Map<Family, Line[]>();
  for (const line of lines) {
    const cur = map.get(line.sku.family) ?? [];
    cur.push(line);
    map.set(line.sku.family, cur);
  }
  for (const arr of map.values()) {
    arr.sort((a, b) => a.sku.code.localeCompare(b.sku.code, undefined, { numeric: true }));
  }
  return map;
}

export function buildOrderText(lines: Line[]): string {
  if (lines.length === 0) return '';
  const grouped = groupByFamily(lines);
  const parts: string[] = ['היי, אשמח לבצע הזמנה טלפונית 🤍', ''];

  for (const [family, items] of grouped.entries()) {
    parts.push(`${FAMILY_EMOJI[family]} ${familyName(family)}`);
    for (const { sku, qty } of items) {
      parts.push(`• ${labelOf(sku)} — ${qty} יח׳`);
    }
    parts.push('');
  }

  const totalItems = lines.reduce((s, l) => s + l.qty, 0);
  const totalPrice = lines.reduce((s, l) => s + l.qty * l.sku.price, 0);
  parts.push(`סה״כ: ${totalItems} פריטים · ${totalPrice} ₪`);

  return parts.join('\n');
}

export function buildWhatsAppHref(lines: Line[]): string {
  const text = buildOrderText(lines);
  return `whatsapp://send?phone=${PHONE}&text=${encodeURIComponent(text)}`;
}
