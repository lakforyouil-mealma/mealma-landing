import type { ColorGroup, Family, FamilyMeta, GroupMeta, Sku } from './types';

export const FAMILIES: FamilyMeta[] = [
  { slug: 'gel-color', name: "לק ג׳ל" },
  { slug: 'color-rubber-base', name: 'ראבר בייס בצבעים' },
  { slug: 'base-top', name: 'בייס וטופ' },
  { slug: 'polygel', name: "פוליג׳ל" },
];

export const GROUPS: GroupMeta[] = [
  { slug: 'white', name: 'לבן' },
  { slug: 'pink', name: 'ורוד' },
  { slug: 'red', name: 'אדום' },
  { slug: 'orange', name: 'כתום' },
  { slug: 'green', name: 'ירוק' },
  { slug: 'blue', name: 'כחול' },
  { slug: 'purple', name: 'סגול' },
  { slug: 'brown', name: 'חום' },
  { slug: 'nude', name: 'ניוד' },
  { slug: 'black', name: 'שחור' },
  { slug: 'grey', name: 'אפור' },
  { slug: 'cream', name: 'קרם' },
  { slug: 'burgundy', name: 'בורדו' },
  { slug: 'peoples-choice', name: "People's Choice" },
];

const PRICE_DEFAULT = 59;
const PRICE_POLYGEL = 118;

const cloudPath = (family: Family, code: string) =>
  `mealma/catalog/${family}/${code}`;

const range = (start: number, end: number) => {
  const arr: number[] = [];
  for (let i = start; i <= end; i += 1) arr.push(i);
  return arr;
};

function gel(codes: number[], group: ColorGroup): Sku[] {
  return codes.map((n) => ({
    code: String(n),
    family: 'gel-color',
    group,
    src: cloudPath('gel-color', String(n)),
    price: PRICE_DEFAULT,
  }));
}

const GEL_COLOR: Sku[] = [
  ...gel([101], 'white'),
  ...gel(range(105, 116), 'pink'),
  ...gel(range(125, 131), 'red'),
  ...gel([140], 'orange'),
  ...gel(range(150, 152), 'green'),
  ...gel(range(160, 164), 'blue'),
  ...gel(range(170, 173), 'purple'),
  ...gel(range(180, 185), 'brown'),
  ...gel([190], 'nude'),
  ...gel([199], 'black'),
  ...gel([201], 'grey'),
  ...gel([210], 'cream'),
  ...gel(range(220, 222), 'burgundy'),
  ...gel(range(301, 322), 'peoples-choice'),
];

const COLOR_RUBBER_BASE: Sku[] = range(501, 512).map((n) => ({
  code: String(n),
  family: 'color-rubber-base',
  src: cloudPath('color-rubber-base', String(n)),
  price: PRICE_DEFAULT,
}));

const BASE_TOP: Sku[] = [
  {
    code: 'rubber-base-coat',
    family: 'base-top',
    src: cloudPath('base-top', 'rubber-base-coat'),
    price: PRICE_DEFAULT,
    label: 'ראבר בייס',
  },
  {
    code: 'no-wipe-top-coat',
    family: 'base-top',
    src: cloudPath('base-top', 'no-wipe-top-coat'),
    price: PRICE_DEFAULT,
    label: 'טופ ללא נטרול',
  },
];

const POLYGEL: Sku[] = range(601, 604).map((n) => ({
  code: String(n),
  family: 'polygel',
  src: cloudPath('polygel', String(n)),
  price: PRICE_POLYGEL,
}));

export const CATALOG: Sku[] = [
  ...GEL_COLOR,
  ...COLOR_RUBBER_BASE,
  ...BASE_TOP,
  ...POLYGEL,
];

export function skusByFamily(family: Family): Sku[] {
  return CATALOG.filter((s) => s.family === family);
}

export function getSku(code: string, family: Family): Sku | undefined {
  return CATALOG.find((s) => s.family === family && s.code === code);
}

export function familyName(slug: Family): string {
  return FAMILIES.find((f) => f.slug === slug)?.name ?? slug;
}

export function groupName(slug: ColorGroup): string {
  return GROUPS.find((g) => g.slug === slug)?.name ?? slug;
}
