import React from 'react';
import { ShieldCheck, Truck, RefreshCcw, Lock } from 'lucide-react';
import styles from './Footer.module.css';

const features = [
  { icon: ShieldCheck, title: 'PREMIUM QUALITY', desc: 'Built to last' },
  { icon: Truck, title: 'FREE SHIPPING', desc: 'On orders above ₹1499' },
  { icon: RefreshCcw, title: 'EASY RETURNS', desc: '14 day return policy' },
  { icon: Lock, title: 'SECURE PAYMENT', desc: '100% protected checkout' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.features}>
          {features.map((feature, idx) => (
            <div key={idx} className={styles.featureItem}>
              <feature.icon className={styles.icon} size={24} strokeWidth={1.5} />
              <div className={styles.featureText}>
                <h4>{feature.title}</h4>
                <p>{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
