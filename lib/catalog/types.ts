export type Family =
  | 'gel-color'
  | 'color-rubber-base'
  | 'base-top'
  | 'polygel';

export type ColorGroup =
  | 'white'
  | 'pink'
  | 'red'
  | 'orange'
  | 'green'
  | 'blue'
  | 'purple'
  | 'brown'
  | 'nude'
  | 'black'
  | 'grey'
  | 'cream'
  | 'burgundy'
  | 'peoples-choice';

export interface Sku {
  code: string;
  family: Family;
  group?: ColorGroup;
  src: string;
  price: number;
  label?: string;
}

export interface FamilyMeta {
  slug: Family;
  name: string;
}

export interface GroupMeta {
  slug: ColorGroup;
  name: string;
}
