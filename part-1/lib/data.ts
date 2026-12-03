import 'server-only';
import { cache } from 'react';
import type { GalleryItem, Product, Review, Settings } from './types';
import { DEFAULT_SETTINGS } from './site';
import { SAMPLE_GALLERY, SAMPLE_PRODUCTS, SAMPLE_SETTINGS } from './sample';
import { publicClient } from './supabase/public';

// A failed read throws, so Next keeps serving the last good page instead of an empty menu.
export const getProducts = cache(async (): Promise<Product[]> => {
  const db = publicClient(); if (!db) return SAMPLE_PRODUCTS;
  const { data, error } = await db.from('products').select('*').eq('is_available', true).order('sort_order').order('name');
  if (error) throw new Error('Menu could not load: ' + error.message);
  return data as Product[];
});
export const getProduct = async (slug: string) => (await getProducts()).find((p) => p.slug === slug);
export const getSettings = cache(async (): Promise<Settings> => {
  const db = publicClient(); if (!db) return SAMPLE_SETTINGS;
  const { data, error } = await db.from('shop_settings').select('*').eq('id', 1).maybeSingle();
  if (error) throw new Error('Settings could not load: ' + error.message);
  return (data as Settings) ?? DEFAULT_SETTINGS;
});
export const getReviews = cache(async (): Promise<Review[]> => {
  const db = publicClient(); if (!db) return [];
  const { data, error } = await db.from('reviews').select('*').eq('is_approved', true).order('created_at', { ascending: false }).limit(12);
  if (error) throw new Error('Reviews could not load: ' + error.message);
  return data as Review[];
});
export const getGallery = cache(async (): Promise<GalleryItem[]> => {
  const db = publicClient(); if (!db) return SAMPLE_GALLERY;
  const { data, error } = await db.from('gallery_items').select('*').eq('is_visible', true).order('sort_order').order('created_at', { ascending: false }).limit(300);
  if (error) throw new Error('Gallery could not load: ' + error.message);
  return data as GalleryItem[];
});
