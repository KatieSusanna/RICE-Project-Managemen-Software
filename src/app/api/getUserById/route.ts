import { NextResponse } from 'next/server';
import { getUserById } from '@/app/lib/data';

export async function GET() {
  try {
    const user = await getUserById();
    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 });
  }
}
