import React from 'react';
import styles from './admin.module.css';
import { Users, DollarSign, Package, ShoppingBag } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Dashboard</h1>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {[
          { title: 'Total Revenue', value: '₹1,24,500', icon: DollarSign },
          { title: 'Total Orders', value: '156', icon: ShoppingBag },
          { title: 'Products', value: '24', icon: Package },
          { title: 'Active Users', value: '892', icon: Users }
        ].map((stat, i) => (
          <div key={i} className={styles.card} style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ backgroundColor: '#f3f4f6', padding: '1rem', borderRadius: '0.5rem', color: '#4b5563' }}>
              <stat.icon size={24} />
            </div>
            <div>
              <p style={{ color: '#6b7280', fontSize: '0.875rem', fontWeight: 500 }}>{stat.title}</p>
              <p style={{ color: '#111827', fontSize: '1.5rem', fontWeight: 600 }}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Recent Orders</h2>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Status</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {[
              { id: '#ORD-001', name: 'Rahul Sharma', date: 'Oct 24, 2024', status: 'Delivered', amount: '₹2,798' },
              { id: '#ORD-002', name: 'Priya Patel', date: 'Oct 23, 2024', status: 'Processing', amount: '₹1,899' },
              { id: '#ORD-003', name: 'Amit Singh', date: 'Oct 22, 2024', status: 'Delivered', amount: '₹999' },
            ].map((order, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 500 }}>{order.id}</td>
                <td>{order.name}</td>
                <td>{order.date}</td>
                <td>
                  <span className={`${styles.statusBadge} ${order.status === 'Delivered' ? styles.statusDelivered : styles.statusProcessing}`}>
                    {order.status}
                  </span>
                </td>
                <td style={{ fontWeight: 500 }}>{order.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
