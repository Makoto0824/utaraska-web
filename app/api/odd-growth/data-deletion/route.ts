import { randomBytes } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { readConfig } from '@/lib/odd-growth/config';
import { parseSignedRequest } from '@/lib/odd-growth/signed-request';

export async function POST(request: NextRequest) {
  const config = readConfig();
  if (!config) {
    return NextResponse.json({ error: 'App configuration is incomplete.' }, { status: 500 });
  }

  const form = await request.formData();
  const signedRequest = String(form.get('signed_request') ?? '');
  const payload = parseSignedRequest(signedRequest, config.appSecret);
  if (!payload?.user_id) {
    return NextResponse.json({ error: 'Invalid signed request.' }, { status: 400 });
  }

  const confirmationCode = randomBytes(8).toString('hex');
  return NextResponse.json({
    url: `${config.appUrl}/odd-growth/review/deletion/${confirmationCode}`,
    confirmation_code: confirmationCode,
  });
}
