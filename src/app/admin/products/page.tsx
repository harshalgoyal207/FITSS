import React from 'react';
import styles from '../admin.module.css';
import { Plus } from 'lucide-react';

export default function AdminProducts() {
  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Products</h1>
        <button className={styles.actionBtn}>
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {[
              { name: 'Core Oversized Tee', cat: 'T-Shirts', price: '₹999', stock: 45, status: 'Active' },
              { name: 'Shadow Hoodie', cat: 'Hoodies', price: '₹1,799', stock: 12, status: 'Active' },
              { name: 'Utility Cargo', cat: 'Cargo Pants', price: '₹1,899', stock: 0, status: 'Out of Stock' },
            ].map((product, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 500 }}>{product.name}</td>
                <td>{product.cat}</td>
                <td>{product.price}</td>
                <td>{product.stock}</td>
                <td>
                  <span className={`${styles.statusBadge} ${product.stock > 0 ? styles.statusDelivered : styles.statusProcessing}`}>
                    {product.status}
                  </span>
                </td>
                <td>
                  <button style={{ color: '#4f46e5', fontWeight: 500, marginRight: '1rem' }}>Edit</button>
                  <button style={{ color: '#ef4444', fontWeight: 500 }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
