import React from 'react';
import Link from 'next/link';
import { Filter, ChevronDown } from 'lucide-react';
import AddToCartBtn from '@/components/AddToCartBtn';
import { products } from '@/data/products';

export default function SalePage() {
  // Let's pretend some products are on sale
  const saleProducts = products.map(p => ({
    ...p,
    oldPrice: p.price + 500
  })).slice(0, 4);

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem 1.5rem', minHeight: '80vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 300, letterSpacing: '0.05em' }}>END OF SEASON SALE</h1>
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
        {saleProducts.map((prod) => (
          <div key={prod.id}>
            <Link href={`/shop/${prod.id}`}>
              <div style={{ width: '100%', aspectRatio: '3/4', backgroundColor: '#eaeaea', borderRadius: '16px', marginBottom: '1rem', backgroundImage: `url(${prod.image})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '10px', left: '10px', background: '#ef4444', color: 'white', padding: '0.25rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', borderRadius: '4px' }}>SALE</div>
              </div>
            </Link>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>{prod.title}</h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{prod.color}</p>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#ef4444' }}>₹{prod.price}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textDecoration: 'line-through' }}>₹{prod.oldPrice}</p>
                </div>
              </div>
              <AddToCartBtn product={prod} className="addBtnSmall" isIconOnly={true} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
