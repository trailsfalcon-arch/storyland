import { cookies } from 'next/headers';

export const ADMIN_COOKIE = 'storyland_admin';

export function adminSecret(): string | null {
  return process.env.ADMIN_API_SECRET || null;
}

export async function isAdminRequest(headerSecret?: string | null, cookieSecret?: string | null) {
  const secret = adminSecret();
  if (!secret) return false;
  return headerSecret === secret || cookieSecret === secret;
}

export async function requireAdminPage() {
  const secret = adminSecret();
  if (!secret) return false;
  const jar = await cookies();
  return jar.get(ADMIN_COOKIE)?.value === secret;
}
