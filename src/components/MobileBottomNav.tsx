"use client";

import React from 'react';
import Link from 'next/link';
import { Home, Grid, Heart, User, ShoppingBag } from 'lucide-react';
import styles from './MobileBottomNav.module.css';
import { useCart } from '@/context/CartContext';

export default function MobileBottomNav() {
  const { cartCount } = useCart();
  return (
    <div className={styles.bottomNav}>
      <Link href="/shop" className={styles.navItem}>
        <Home size={24} strokeWidth={1.5} />
        <span>SHOP</span>
      </Link>
      <Link href="/collections" className={styles.navItem}>
        <Grid size={24} strokeWidth={1.5} />
        <span>COLLECTIONS</span>
      </Link>
      
      <Link href="/" className={styles.navLogo}>
        <div className={styles.logoCircle}>
          F
        </div>
      </Link>
      
      <Link href="/cart" className={styles.navItem}>
        <div className={styles.iconWrapper}>
          <ShoppingBag size={24} strokeWidth={1.5} />
          {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
        </div>
        <span>CART</span>
      </Link>
      <Link href="/account" className={styles.navItem}>
        <User size={24} strokeWidth={1.5} />
        <span>ACCOUNT</span>
      </Link>
    </div>
  );
}
