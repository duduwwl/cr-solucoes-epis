import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/admin-auth';
import { getDb } from '@/lib/db';
import { isTrustedOrigin } from '@/lib/security';

export const runtime = 'nodejs';

const bucket = 'product-images';
const maxFileSize = 5 * 1024 * 1024;
const extensions: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

function denied() { return NextResponse.json({ error: 'Acesso administrativo necessário.' }, { status: 401 }); }

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request) || !isTrustedOrigin(request)) return denied();
  const file = (await request.formData().catch(() => null))?.get('file');
  if (!file || typeof file === 'string' || !extensions[file.type] || file.size < 1 || file.size > maxFileSize) {
    return NextResponse.json({ error: 'Envie PNG, JPG ou WebP de até 5 MB.' }, { status: 400 });
  }
  try {
    const db = getDb();
    const created = await db.storage.createBucket(bucket, { public: true, fileSizeLimit: maxFileSize, allowedMimeTypes: Object.keys(extensions) });
    if (created.error && !/already exists/i.test(created.error.message)) throw created.error;
    const path = `${new Date().toISOString().slice(0, 10)}/${randomUUID()}.${extensions[file.type]}`;
    const uploaded = await db.storage.from(bucket).upload(path, file, { contentType: file.type, cacheControl: '31536000', upsert: false });
    if (uploaded.error) throw uploaded.error;
    const { data } = db.storage.from(bucket).getPublicUrl(path);
    return NextResponse.json({ url: data.publicUrl }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Não foi possível enviar a foto.' }, { status: 503 });
  }
}
