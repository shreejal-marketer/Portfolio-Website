import { NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({ name: z.string(), email: z.string().email(), phone: z.string(), business: z.string(), service: z.string(), message: z.string() });

export async function POST(request: Request) {
  const body = await request.json();
  const result = contactSchema.safeParse(body);
  if (!result.success) return NextResponse.json({ ok: false, errors: result.error.flatten() }, { status: 400 });
  return NextResponse.json({ ok: true });
}
