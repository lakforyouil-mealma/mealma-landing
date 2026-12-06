export type StudioFamily = 'gel-color' | 'color-rubber-base' | 'base-top';

export interface ShopImg {
  src: string;
  w: number;
  h: number;
}

export interface Shade {
  id: string;
  family: StudioFamily;
  code: string;
  title: string;
  name: string | null;
  hex: string | null;
  group: string | null;
  groupName: string | null;
  price: number;
  compareAt: number | null;
  available: boolean;
  isNew: boolean;
  url: string;
  bottle: ShopImg | null;
  hand: ShopImg | null;
  handStudio: boolean;
  interior: ShopImg | null;
}
