import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Storyland</h1>
      <p>Beautiful stories. Wonderful lessons.</p>
      <p>
        <Link href="/privacy" style={{ color: '#FF7A59', textDecoration: 'underline' }}>
          Privacy Policy
        </Link>
      </p>
    </div>
  );
}
