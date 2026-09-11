import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ADMIN_COOKIE, adminSecret } from '../../lib/auth';

async function login(formData: FormData) {
  'use server';
  const secret = adminSecret();
  const password = String(formData.get('password') || '');
  if (!secret || password !== secret) {
    redirect('/login?error=1');
  }
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, secret, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect('/');
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const configured = !!adminSecret();

  return (
    <div className="container" style={{ maxWidth: 420 }}>
      <header className="header">
        <h1>Admin sign in</h1>
      </header>
      <div className="card" style={{ padding: '2rem' }}>
        {!configured && (
          <p className="error" style={{ marginBottom: '1rem' }}>
            ADMIN_API_SECRET is not set. Add it to the server environment before signing in.
          </p>
        )}
        {params.error && (
          <p className="error" style={{ marginBottom: '1rem' }}>
            Incorrect password.
          </p>
        )}
        <form action={login}>
          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Admin secret
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-input"
              autoComplete="current-password"
              required
              disabled={!configured}
            />
          </div>
          <button type="submit" className="button primary" disabled={!configured}>
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}
