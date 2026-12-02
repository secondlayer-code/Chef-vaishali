import { SettingsForm } from '@/components/admin/SettingsForm';
import { requireAdmin } from '@/lib/supabase/server';
import type { Settings } from '@/lib/types';
export default async function Page() {
  const { db } = await requireAdmin(); const { data, error } = await db.from('shop_settings').select('*').eq('id', 1).maybeSingle();
  if (error || !data) throw new Error('Settings are missing. Run 0002_seed.sql.');
  return <><h1 className="mb-6 text-4xl">Settings</h1><SettingsForm s={data as Settings} /></>;
}
