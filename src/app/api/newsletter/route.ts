import { NextResponse } from 'next/server';
import { addSubscriber, getSubscribers } from '@/lib/db';
import { isAdminAuthenticated } from '@/lib/auth';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated(request))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const subscribers = await getSubscribers();
  return NextResponse.json({ count: subscribers.length, subscribers });
}

export async function POST(request: Request) {
  try {
    const { email, source } = (await request.json()) as { email?: string; source?: string };
    if (!email || !EMAIL_REGEX.test(email.trim())) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    const subscriber = await addSubscriber(email, source || 'blog');
    return NextResponse.json({ subscribed: true, subscriber }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Could not save subscription.' }, { status: 500 });
  }
}
