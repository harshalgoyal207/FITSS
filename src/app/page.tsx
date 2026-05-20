import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import AddToCartBtn from "@/components/AddToCartBtn";
import styles from "./page.module.css";

import { categories, newArrivals } from "@/data/products";

export default function Home() {
  return (
    <div className={styles.main}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <div className={styles.heroTextContainer}>
            <p className={styles.newDrop}>NEW DROP '24</p>
            <h1 className={styles.heroTitle}>
              ELEVATE<br />YOUR STYLE
            </h1>
            <p className={styles.heroDesc}>
              Minimal fits. Maximum impact.<br />
              Designed for the modern generation.
            </p>
            <Link href="/shop" className={styles.shopNowBtn}>
              SHOP NOW <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className={styles.heroCard}>
            <p className={styles.cardSubtitle}>SUMMER COLLECTION</p>
            <h3 className={styles.cardTitle}>'24</h3>
            <div className={styles.cardBottom}>
              <span className={styles.cardTag}>LIMITED DROP</span>
              <button className={styles.circleBtn}><Plus size={16} /></button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className={styles.sectionContainer}>
        <div className={styles.categoryGrid}>
          {categories.map((cat) => (
            <Link href={`/category/${cat.title.toLowerCase()}`} key={cat.id} className={styles.categoryCard}>
              <div className={styles.categoryImagePlaceholder} style={{ backgroundImage: `url(${cat.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div className={styles.categoryOverlay}>
                <h3 className={styles.categoryTitle}>{cat.title}</h3>
                <button className={styles.circleBtnSmall}><ArrowRight size={14} /></button>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className={styles.sectionContainer}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>NEW ARRIVALS</h2>
          <Link href="/new-arrivals" className={styles.viewAllLink}>
            VIEW ALL <ArrowRight size={14} />
          </Link>
        </div>
        
        <div className={styles.productsScroll}>
          {newArrivals.map((prod) => (
            <div key={prod.id} className={styles.productCard}>
              <div className={styles.productImagePlaceholder} style={{ backgroundImage: `url(${prod.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div className={styles.productInfo}>
                <div className={styles.productDetails}>
                  <h3 className={styles.productName}>{prod.title}</h3>
                  <p className={styles.productColor}>{prod.color}</p>
                  <p className={styles.productPrice}>₹{prod.price}</p>
                </div>
                <AddToCartBtn product={prod} className={styles.addBtn} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sale Banner */}
      <section className={styles.sectionContainer}>
        <div className={styles.saleBanner}>
          <div className={styles.saleContent}>
            <p className={styles.saleSubtitle}>END OF SEASON</p>
            <h2 className={styles.saleTitle}>SALE</h2>
            <p className={styles.saleDiscount}>UP TO <strong>50% OFF</strong></p>
            <p className={styles.saleLimited}>LIMITED TIME ONLY</p>
            <Link href="/sale" className={styles.saleBtn}>
              SHOP THE SALE <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className={styles.saleCardLeft}>
            <p>BIGGEST SALE<br/>OF THE YEAR</p>
            <button className={styles.circleBtn}><Plus size={16} /></button>
          </div>
          
          <div className={styles.saleCardRight}>
            <p>ON ALL<br/>COLLECTIONS</p>
            <button className={styles.circleBtn}><Plus size={16} /></button>
          </div>
        </div>
      </section>

      {/* Lookbook */}
      <section className={styles.sectionContainer}>
        <div className={styles.lookbookSection}>
          <div className={styles.lookbookContent}>
            <p className={styles.lookbookSubtitle}>LOOKBOOK '24</p>
            <h2 className={styles.lookbookTitle}>SUMMER EDIT</h2>
            <p className={styles.lookbookDesc}>
              Clean fits for a strong<br/>and fearless identity.
            </p>
            <Link href="/lookbook" className={styles.lookbookBtn}>
              EXPLORE LOOKBOOK <ArrowRight size={16} />
            </Link>
          </div>
          <div className={styles.lookbookImages}>
            <div className={styles.lookbookImgPlaceholder} style={{ backgroundImage: `url(https://images.unsplash.com/photo-1523398002811-999aa8e9f5b9?w=400&q=80)`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className={styles.lookbookImgPlaceholder} style={{ backgroundImage: `url(https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80)`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className={styles.lookbookImgPlaceholder} style={{ backgroundImage: `url(https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=80)`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className={styles.lookbookImgPlaceholder} style={{ backgroundImage: `url(https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&q=80)`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          </div>
        </div>
      </section>
      
      {/* Instagram Grid */}
      <section className={styles.sectionContainer}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>@FITSS.STYLE</h2>
          <a href="#" className={styles.viewAllLink}>
            VIEW ON INSTAGRAM <ArrowRight size={14} />
          </a>
        </div>
        <div className={styles.instaGrid}>
          {[
            '1515886657613-9f3515b0c78f', '1523398002811-999aa8e9f5b9', '1509942774463-acf339cf87d5',
            '1521572163474-6864f9cf17ab', '1556821840-3a63f95609a7', '1624378439575-d8705ad7ae80'
          ].map((id, i) => (
            <div key={i} className={styles.instaImgPlaceholder} style={{ backgroundImage: `url(https://images.unsplash.com/photo-${id}?w=300&q=80)`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          ))}
        </div>
      </section>
    </div>
  );
}
