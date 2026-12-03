import { z } from 'zod';
const name = z.string().trim().min(2, 'Enter your name').max(80, 'That name is too long');
const phone = z.string().transform((s) => s.replace(/[\s()-]/g, '')).pipe(z.string().regex(/^(\+?91|0)?[6-9]\d{9}$/, 'Enter a 10-digit mobile number'));
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a date');

export const orderSchema = z.object({
  client_token: z.uuid(), customer_name: name, phone,
  fulfilment: z.enum(['delivery', 'pickup']),
  address: z.string().trim().max(400).default(''),
  needed_date: day, needed_time: z.string().regex(/^\d{2}:00$/, 'Choose a time'),
  instructions: z.string().trim().max(600, 'Keep this under 600 characters').default(''),
  items: z.array(z.object({
    product_id: z.uuid(), name: z.string().max(100), size: z.string().max(60), flavour: z.string().max(60),
    egg: z.enum(['egg', 'eggless']), note: z.string().trim().max(300), quantity: z.number().int().min(1).max(20),
  })).min(1, 'Your cart is empty').max(30),
}).refine((o) => o.fulfilment === 'pickup' || o.address.length >= 8, { path: ['address'], message: 'Enter the full delivery address', when: () => true });
export type OrderInput = z.input<typeof orderSchema>;

export const enquirySchema = z.object({
  customer_name: name, phone,
  cake_type: z.string().trim().min(2, 'Choose a cake type').max(80),
  flavour: z.string().trim().min(2, 'Choose a flavour').max(80),
  size: z.string().trim().min(1, 'Choose a size').max(60),
  needed_date: day, details: z.string().trim().max(1500).default(''),
});
export const reviewSchema = z.object({
  customer_name: z.string().trim().min(2, 'Enter your name').max(60),
  rating: z.coerce.number().int().min(1, 'Choose a star rating').max(5),
  body: z.string().trim().min(5, 'Write a few words').max(600),
});
const size = z.object({ label: z.string().trim().min(1, 'Every size needs a name').max(60), price: z.coerce.number().int('Use whole rupees').min(1, 'Every size needs a price').max(500000) });
export const productSchema = z.object({
  name: z.string().trim().min(2, 'Enter a name').max(100), description: z.string().trim().max(2000), ingredients: z.string().trim().max(1000),
  category: z.enum(['cakes', 'pastries', 'brownies', 'cupcakes', 'special']),
  images: z.array(z.string().max(500)).max(8),
  sizes: z.array(size).min(1, 'Add at least one size and price').max(12),
  flavours: z.array(z.string().trim().min(1).max(60)).max(20),
  egg_option: z.enum(['eggless', 'egg', 'both']),
  is_available: z.boolean(), is_sold_out: z.boolean(), is_featured: z.boolean(),
}).refine((p) => new Set(p.sizes.map((s) => s.label)).size === p.sizes.length, { path: ['sizes'], message: 'Two sizes have the same name' });
export const gallerySchema = z.object({
  title: z.string().trim().min(2, 'Enter a name').max(100), occasion: z.enum(['wedding', 'engagement', 'birthday', 'flowers', 'hamper', 'kitchen']),
  product_slug: z.string().max(80).nullable(), urls: z.array(z.string().max(500)).min(1, 'Choose a photo').max(10),
});
export const settingsSchema = z.object({
  whatsapp_number: z.string().transform((s) => s.replace(/\D/g, '')).pipe(z.string().regex(/^\d{11,15}$/, 'Include the country code, like 91 78377 16100')),
  accepting_orders: z.boolean(), booked_until: day.nullable(),
  lead_days: z.coerce.number().int().min(0).max(60), delivery_fee: z.coerce.number().int().min(0).max(10000),
  open_hour: z.coerce.number().int().min(0).max(23), close_hour: z.coerce.number().int().min(1).max(24),
  notice: z.string().trim().max(200),
}).refine((s) => s.close_hour > s.open_hour, { path: ['close_hour'], message: 'Closing time must be after opening time' });
/** First error for each field, ready to show next to its input. */
export const fieldErrors = (e: z.ZodError) => {
  const out: Record<string, string> = {};
  for (const i of e.issues) { const k = String(i.path[0] ?? 'form'); out[k] ??= i.message; }
  return out;
};
