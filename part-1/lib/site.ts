import type { Settings } from './types';
export const SITE = {
  name: 'The Street Bakery',
  chef: 'Chef Vaishali Rana',
  instagram: 'https://www.instagram.com/thestreetbakery/',
  handle: '@thestreetbakery',
  area: 'Patiala and Chandigarh',
  phone: '917837716100',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
};
export const DEFAULT_SETTINGS: Settings = {
  whatsapp_number: SITE.phone, accepting_orders: true, booked_until: null, lead_days: 2,
  delivery_fee: 0, open_hour: 10, close_hour: 19, notice: '',
};
