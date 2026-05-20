"use client";

import React from 'react';
import Link from 'next/link';
import { Menu, Search, User, ShoppingBag } from 'lucide-react';
import styles from './Header.module.css';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { cartCount } = useCart();
  return (
    <>
      <div className={styles.topBar}>
        <p>FREE SHIPPING ON ORDERS ABOVE ₹1499</p>
      </div>
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.left}>
            <button className={styles.iconButton} aria-label="Menu">
              <Menu size={24} strokeWidth={1.5} />
            </button>
            <nav className={styles.nav}>
              <Link href="/shop" className={styles.navLink}>SHOP</Link>
              <Link href="/collections" className={styles.navLink}>COLLECTIONS</Link>
              <Link href="/new-arrivals" className={styles.navLink}>NEW ARRIVALS</Link>
            </nav>
          </div>
          
          <div className={styles.logoContainer}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoIcon}>F</span>
              <span className={styles.logoText}>FITSS</span>
            </Link>
          </div>

          <div className={styles.right}>
            <button className={styles.iconButton} aria-label="Search">
              <Search size={22} strokeWidth={1.5} />
            </button>
            <Link href="/account" className={`${styles.iconButton} ${styles.hideMobile}`} aria-label="User Account">
              <User size={22} strokeWidth={1.5} />
            </Link>
            <Link href="/cart" className={styles.iconButton} aria-label="Shopping Cart">
              <ShoppingBag size={22} strokeWidth={1.5} />
              {cartCount > 0 && <span className={styles.cartCount}>{cartCount}</span>}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
