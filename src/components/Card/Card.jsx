
import React from "react";
import styles from "./Card.module.css";

export default function Card() {
  return (

      <article className={styles.card}>
        <div className={styles.cardInner}>

          <div className={styles.front}>
            <div className={styles.imageWrapper}>
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
                alt="Ocean Sneakers"
                className={styles.image}
              />

              <span className={`${styles.badge} ${styles.blue}`}>
                ✦ BESTSELLER
              </span>

              <span className={styles.number}>01</span>

              <div className={styles.imageOverlay}>
                <span>DISCOVER BEAUTY ↗</span>
              </div>
            </div>

            <div className={styles.info}>
              <div className={styles.productDetails}>
                <span className={styles.category}>ESSENTIAL COLLECTION</span>
                <h3>Ocean Sneakers</h3>
              </div>
              <div className={styles.price}>$129</div>
            </div>

            <div className={styles.cardBottom}>
              <span>MAISON SELECTION</span>
              <span>✳</span>
            </div>
          </div>

          <div className={styles.back}>
            <div className={styles.backDecoration}>✳</div>
            <span className={styles.backLabel}>MAISON — SELECTED FOR YOU</span>
            <h3>Ocean<br /><i>Sneakers</i></h3>
            <div className={styles.backLine}></div>
            <p>Everyday elegance, made for you.</p>
            <strong>$129</strong>
            <span className={styles.backFooter}>BEAUTY IN EVERY DETAIL</span>
          </div>

        </div>
      </article>


  );
}
