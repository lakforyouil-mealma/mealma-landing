type GtagFn = (
  command: 'event' | 'config' | 'set' | 'js',
  target: string,
  params?: Record<string, unknown>
) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
    dataLayer?: unknown[];
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag !== 'function') {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ event, ...params });
    return;
  }
  window.gtag('event', event, params);
}

export const events = {
  whatsappLead: (source: string) =>
    track('generate_lead', { method: 'whatsapp', source, currency: 'ILS' }),
  phoneCall: (source: string) =>
    track('generate_lead', { method: 'phone', source, currency: 'ILS' }),
  catalogOpen: (source: string) =>
    track('select_content', { content_type: 'catalog', source }),
  cartAdd: (code: string, family: string, price: number) =>
    track('add_to_cart', {
      currency: 'ILS',
      value: price,
      items: [{ item_id: code, item_category: family, price, quantity: 1 }],
    }),
  cartRemove: (code: string, family: string, price: number) =>
    track('remove_from_cart', {
      currency: 'ILS',
      value: price,
      items: [{ item_id: code, item_category: family, price, quantity: 1 }],
    }),
  cartClear: () => track('clear_cart'),
  cartCheckout: (totalItems: number, totalPrice: number) =>
    track('begin_checkout', {
      currency: 'ILS',
      value: totalPrice,
      method: 'whatsapp',
      num_items: totalItems,
    }),
  imageZoom: (code: string, family: string) =>
    track('view_item', {
      items: [{ item_id: code, item_category: family }],
    }),
};
