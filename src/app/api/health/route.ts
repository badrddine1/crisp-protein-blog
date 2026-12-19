import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    ok: true,
    storage: process.env.SUPABASE_URL ? 'supabase' : 'local-json-seed',
    timestamp: new Date().toISOString()
  });
}
