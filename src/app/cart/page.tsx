"use client";

import React from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import styles from './cart.module.css';

export default function CartPage() {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useCart();
  const shipping = cartTotal > 1499 ? 0 : 100;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>YOUR CART</h1>
      
      {cart.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>Your cart is empty.</p>
          <Link href="/shop" className={styles.continueBtn}>
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <div className={styles.layout}>
          <div>
            {/* Cart Items */}
            {cart.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <div 
                  className={styles.itemImage} 
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className={styles.itemDetails}>
                  <div className={styles.itemHeader}>
                    <div>
                      <h3 className={styles.itemTitle}>{item.title}</h3>
                      <p className={styles.itemMeta}>{item.color} / M</p>
                    </div>
                    <p className={styles.itemPrice}>₹{item.price}</p>
                  </div>
                  <div className={styles.itemActions}>
                    <div className={styles.qtyControl}>
                      <button onClick={() => updateQuantity(item.id, -1)} className={styles.qtyBtn}>
                        <Minus size={14} />
                      </button>
                      <span className={styles.qtyValue}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className={styles.qtyBtn}>
                        <Plus size={14} />
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className={styles.removeBtn}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className={styles.summary}>
            <h2 className={styles.summaryTitle}>ORDER SUMMARY</h2>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
            </div>
            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span>₹{cartTotal + shipping}</span>
            </div>
            
            <button className={styles.checkoutBtn}>
              CHECKOUT <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
