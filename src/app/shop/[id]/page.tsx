import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductById } from '@/data/products';
import { Truck, RotateCcw, ShieldCheck } from 'lucide-react';
import AddToCartBtn from '@/components/AddToCartBtn';
import styles from './product.module.css';

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = getProductById(resolvedParams.id);

  if (!product) {
    notFound();
  }

  return (
    <div className={styles.container}>
      <div className={styles.breadcrumb}>
        <Link href="/">Home</Link>
        <span className={styles.separator}>/</span>
        <Link href="/shop">Shop</Link>
        <span className={styles.separator}>/</span>
        <span className={styles.current}>{product.title}</span>
      </div>

      <div className={styles.productLayout}>
        <div className={styles.imageGallery}>
          <div 
            className={styles.mainImage} 
            style={{ backgroundImage: `url(${product.image})` }}
          />
        </div>

        <div className={styles.details}>
          <h1 className={styles.title}>{product.title}</h1>
          <p className={styles.price}>₹{product.price}</p>
          
          <p className={styles.description}>
            {product.description}
          </p>

          <div>
            <span className={styles.colorLabel}>
              Color: <span className={styles.colorValue}>{product.color}</span>
            </span>
          </div>

          <div className={styles.sizeSelector}>
            <div className={styles.sizeHeader}>
              <span className={styles.sizeLabel}>Select Size</span>
              <span className={styles.sizeGuide}>Size Guide</span>
            </div>
            <div className={styles.sizeGrid}>
              <button className={`${styles.sizeBtn} ${styles.sizeBtnActive}`}>S</button>
              <button className={styles.sizeBtn}>M</button>
              <button className={styles.sizeBtn}>L</button>
              <button className={styles.sizeBtn}>XL</button>
            </div>
          </div>

          <AddToCartBtn product={product} className={styles.addBtnFull} isIconOnly={false} />

          <div className={styles.features}>
            <div className={styles.featureItem}>
              <Truck size={20} />
              <span>Free shipping on orders over ₹1499</span>
            </div>
            <div className={styles.featureItem}>
              <RotateCcw size={20} />
              <span>Free 7-day returns</span>
            </div>
            <div className={styles.featureItem}>
              <ShieldCheck size={20} />
              <span>Secure checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
