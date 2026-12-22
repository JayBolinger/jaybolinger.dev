// security.txt (RFC 9116), rebuilt on every deploy so the expiry date stays a year out.
import { site } from '../../data/site.mjs';

export function GET() {
  const expires = new Date(Date.now() + site.security_txt_days_valid * 86_400_000);
  const body = [
    `Contact: mailto:${site.email}`,
    `Expires: ${expires.toISOString().replace(/\.\d{3}Z$/, 'Z')}`,
    'Preferred-Languages: en',
    `Canonical: ${site.url}/.well-known/security.txt`,
    `Policy: ${site.url}/site-security/`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
