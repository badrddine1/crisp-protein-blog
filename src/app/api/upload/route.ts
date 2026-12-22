import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { uploadImageToR2 } from '@/lib/r2';

const ALLOWED_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif'
};

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated(request))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const rawSlug = String(formData.get('slug') || '').trim();

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Image file is required' }, { status: 400 });
    }

    const ext = ALLOWED_TYPES[file.type.toLowerCase()];
    if (!ext) {
      return NextResponse.json(
        { error: 'Unsupported image format. Please upload JPG, PNG, WebP, or AVIF.' },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'Image must be 10 MB or smaller.' }, { status: 400 });
    }

    const safeName = (rawSlug || file.name.replace(/\.[^.]+$/, ''))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'recipe';

    const key = `recipes/${safeName}-${Date.now()}.${ext}`;
    const arrayBuffer = await file.arrayBuffer();
    const url = await uploadImageToR2({
      buffer: Buffer.from(arrayBuffer),
      contentType: file.type.toLowerCase(),
      key
    });

    return NextResponse.json({ url, key }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to upload image to R2' },
      { status: 500 }
    );
  }
}
