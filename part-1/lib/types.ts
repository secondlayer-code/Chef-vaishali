export type Size = { label: string; price: number };
export type Category = 'cakes' | 'pastries' | 'brownies' | 'cupcakes' | 'special';
export type EggOption = 'eggless' | 'egg' | 'both';
export const ORDER_STATUSES = ['pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'cakes', label: 'Cakes' },
  { id: 'pastries', label: 'Pastries' },
  { id: 'brownies', label: 'Brownies' },
  { id: 'cupcakes', label: 'Cupcakes' },
  { id: 'special', label: 'Special collections' },
];
export const EGG_LABEL: Record<EggOption, string> = { eggless: 'Eggless', egg: 'With egg', both: 'Eggless or with egg' };

export type Product = {
  id: string; slug: string; name: string; description: string; ingredients: string; category: Category;
  images: string[]; sizes: Size[]; flavours: string[]; egg_option: EggOption;
  is_available: boolean; is_sold_out: boolean; is_featured: boolean; sort_order: number;
};
export type Settings = {
  whatsapp_number: string; accepting_orders: boolean; booked_until: string | null; lead_days: number;
  delivery_fee: number; open_hour: number; close_hour: number; notice: string;
};
export type OrderItem = {
  id: string; order_id?: string; product_id: string | null; name: string; size: string; flavour: string;
  egg: string; note: string; quantity: number; unit_price: number;
};
export type Order = {
  id: string; order_number: number; customer_name: string; phone: string; fulfilment: 'delivery' | 'pickup';
  address: string; needed_date: string; needed_time: string; instructions: string;
  subtotal: number; delivery_fee: number; total: number; status: OrderStatus; created_at: string; items: OrderItem[];
};
export type Enquiry = {
  id: string; customer_name: string; phone: string; cake_type: string; flavour: string; size: string;
  needed_date: string; details: string; image_path: string | null; status: 'new' | 'replied' | 'closed'; created_at: string;
};
export type Review = { id: string; customer_name: string; rating: number; body: string; is_approved: boolean; created_at: string };

export const OCCASIONS = [
  { id: 'wedding', label: 'Weddings' }, { id: 'engagement', label: 'Engagements' }, { id: 'birthday', label: 'Birthdays' },
  { id: 'flowers', label: 'Flowers' }, { id: 'hamper', label: 'Hampers' }, { id: 'kitchen', label: 'Behind the scenes' },
] as const;
export type GalleryItem = { id: string; title: string; occasion: (typeof OCCASIONS)[number]['id']; kind: 'photo' | 'video'; src: string; poster: string; product_slug: string | null; is_visible: boolean; sort_order: number; created_at: string };
