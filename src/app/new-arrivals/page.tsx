import React from 'react';
import Link from 'next/link';
import { Filter, ChevronDown } from 'lucide-react';
import AddToCartBtn from '@/components/AddToCartBtn';
import { newArrivals } from '@/data/products';

export default function NewArrivalsPage() {
  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem 1.5rem', minHeight: '80vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 300, letterSpacing: '0.05em' }}>NEW ARRIVALS</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>
            <Filter size={16} /> FILTER
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>
            SORT <ChevronDown size={16} />
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem' }}>
        {newArrivals.map((prod) => (
          <div key={prod.id}>
            <Link href={`/shop/${prod.id}`}>
              <div style={{ width: '100%', aspectRatio: '3/4', backgroundColor: '#eaeaea', borderRadius: '16px', marginBottom: '1rem', backgroundImage: `url(${prod.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            </Link>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>{prod.title}</h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{prod.color}</p>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>₹{prod.price}</p>
              </div>
              <AddToCartBtn product={prod} className="addBtnSmall" isIconOnly={true} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
