'use client';

import Image, { type ImageLoader, type ImageProps } from 'next/image';

// Shopify's CDN resizes on its own (and serves WebP), so skip Next's optimiser.
const shopifyLoader: ImageLoader = ({ src, width }) => `${src}${src.includes('?') ? '&' : '?'}width=${width}`;

export default function ShopImage(props: Omit<ImageProps, 'loader'>) {
  // eslint-disable-next-line jsx-a11y/alt-text -- alt is required by ImageProps and passed through
  return <Image {...props} loader={shopifyLoader} />;
}
