import React from 'react';
import Link from 'next/link';

export default function LookbookPage() {
  const lookbookImages = [
    'https://images.unsplash.com/photo-1523398002811-999aa8e9f5b9?w=800&q=80',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80',
    'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80'
  ];

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem 1.5rem', minHeight: '80vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <p style={{ fontSize: '0.875rem', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: '1rem' }}>LOOKBOOK '24</p>
        <h1 style={{ fontSize: '3rem', fontWeight: 300, letterSpacing: '0.05em', marginBottom: '1rem' }}>SUMMER EDIT</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto' }}>
          Clean fits for a strong and fearless identity. Explore our latest styling for the season.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {lookbookImages.map((img, i) => (
          <div 
            key={i} 
            style={{ 
              width: '100%', 
              aspectRatio: '3/4', 
              backgroundColor: '#eaeaea', 
              borderRadius: '16px', 
              backgroundImage: `url(${img})`, 
              backgroundSize: 'cover', 
              backgroundPosition: 'center' 
            }}
          />
        ))}
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '4rem' }}>
        <Link href="/shop" style={{ display: 'inline-block', padding: '1rem 3rem', backgroundColor: 'var(--black)', color: 'var(--white)', borderRadius: '999px', fontWeight: 600, fontSize: '0.875rem' }}>
          SHOP THE COLLECTION
        </Link>
      </div>
    </div>
  );
}
