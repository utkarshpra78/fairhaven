import Link from 'next/link';
import React from 'react';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '70vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: '20px',
      backgroundColor: 'var(--off-white)'
    }}>
      <h1 style={{
        fontFamily: 'var(--font-playfair), serif',
        fontSize: '4rem',
        color: 'var(--navy)',
        marginBottom: '20px'
      }}>
        Coming Soon
      </h1>
      <p style={{
        fontFamily: 'var(--font-inter), sans-serif',
        fontSize: '1.25rem',
        color: 'var(--text-muted)',
        maxWidth: '600px',
        marginBottom: '40px',
        lineHeight: '1.6'
      }}>
        We are currently building this page to bring you an exceptional real estate experience. Please check back later!
      </p>
      <Link href="/" className="btn-gold" style={{ textDecoration: 'none', display: 'inline-block' }}>
        RETURN HOME
      </Link>
    </div>
  );
}
