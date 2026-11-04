import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { defaultLandingSettings, landingSettingKeys } from '@/data/landing';
import { isAdminRequest } from '@/lib/admin-auth';
import { getDb } from '@/lib/db';
import { isTrustedOrigin } from '@/lib/security';

export const runtime = 'nodejs';
const text = z.string().trim().min(1).max(500);
const color = z.string().regex(/^#[0-9a-fA-F]{6}$/);
const payload = z.object({
  heroKicker: text.max(120), heroTitle: text.max(120), heroDescription: text,
  heroPrimaryCta: text.max(60), heroSecondaryCta: text.max(60),
  assuranceOne: text.max(80), assuranceTwo: text.max(80), assuranceThree: text.max(80),
  categoriesEyebrow: text.max(80), categoriesTitle: text.max(120), categoriesDescription: text,
  featuredEyebrow: text.max(80), featuredTitle: text.max(120), featuredCta: text.max(60),
  businessEyebrow: text.max(80), businessTitle: text.max(120), businessCta: text.max(60),
  storyEyebrow: text.max(80), storyTitle: text.max(120), storyDescription: text,
  faqEyebrow: text.max(80), faqTitle: text.max(120), faqDescription: text,
  locationEyebrow: text.max(80), locationTitle: text.max(120), locationDescription: text, locationCta: text.max(60),
  primaryColor: color, pageColor: color, inkColor: color, surfaceColor: color,
});
const denied = () => NextResponse.json({ error: 'Acesso administrativo necessário.' }, { status: 401 });

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) return denied();
  try {
    const { data, error } = await getDb().from('site_settings').select('key, value').in('key', landingSettingKeys);
    if (error) throw error;
    return NextResponse.json({ settings: (data ?? []).reduce((value, row) => ({ ...value, [row.key]: row.value }), { ...defaultLandingSettings }) });
  } catch { return NextResponse.json({ error: 'Banco indisponível.' }, { status: 503 }); }
}

export async function PATCH(request: NextRequest) {
  if (!isAdminRequest(request) || !isTrustedOrigin(request)) return denied();
  const parsed = payload.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Dados da landing inválidos.' }, { status: 400 });
  try {
    const rows = landingSettingKeys.map((key) => ({ key, value: parsed.data[key], updated_at: new Date().toISOString() }));
    const { error } = await getDb().from('site_settings').upsert(rows);
    if (error) throw error;
    return NextResponse.json({ settings: parsed.data });
  } catch { return NextResponse.json({ error: 'Não foi possível salvar a landing.' }, { status: 503 }); }
}
