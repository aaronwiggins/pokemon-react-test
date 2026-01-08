import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="app">
      <div style={{ 
        textAlign: 'center', 
        color: 'white', 
        padding: '4rem 2rem',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Pokemon Not Found</h1>
        <p style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>
          The Pokemon you&apos;re looking for doesn&apos;t exist or couldn&apos;t be found.
        </p>
        <Link 
          href="/" 
          style={{
            display: 'inline-block',
            padding: '0.75rem 2rem',
            backgroundColor: 'white',
            color: '#667eea',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            transition: 'transform 0.2s',
          }}
        >
          Back to Search
        </Link>
      </div>
    </div>
  );
}
