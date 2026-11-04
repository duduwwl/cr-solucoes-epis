import { NextResponse } from 'next/server';
import { defaultLandingSettings, landingSettingKeys, type LandingSettings } from '@/data/landing';
import { getDb } from '@/lib/db';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const { data, error } = await getDb().from('site_settings').select('key, value').in('key', landingSettingKeys);
    if (error) throw error;
    const settings = (data ?? []).reduce((value, row) => ({ ...value, [row.key]: row.value }), { ...defaultLandingSettings }) as LandingSettings;
    return NextResponse.json({ settings }, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } });
  } catch {
    return NextResponse.json({ settings: defaultLandingSettings });
  }
}
