import React from "react";
import styles from "./Card.module.css";

function Card({ title, price, imgSrc }) {

  
  

  return (
    <article className={styles.cardWrapper}>
      <div className={styles.cardInner}>
        <div className={styles.front}>
          <figure className={styles.imageWrapper}>
            <img
              src={imgSrc}
              alt="Radiant Glow Serum"
              className={styles.image}
              loading="lazy"
            />

            <span className={styles.floatingTag}>
              <span className={styles.sparkle}>✦</span>
              <span className={styles.badgeText}>BESTSELLER</span>
            </span>

            <button
              type="button"
              className={styles.favoriteBtn}
              aria-label="افزودن به علاقه‌مندی‌ها"
            >
              ♡
            </button>

            <div className={styles.quickFlipBtn}>
              <span>DETAILS & ESSENCE</span>
              <span className={styles.flipIcon}>↗</span>
            </div>
          </figure>

          <div className={styles.info}>
            <header className={styles.productDetails}>
              <span className={styles.category}>ESSENTIAL COLLECTION</span>
              <h2 className={styles.title} title="Radiant Glow Serum">
               {title}
              </h2>
            </header>

            <div className={styles.priceContainer}>
              <span className={styles.priceLabel}>PRICE</span>
              <data className={styles.price} value="48.00">
                $ {price}
              </data>
            </div>
          </div>

          <footer className={styles.cardBottom}>
            <span className={styles.brandMark}>MAISON SELECTION</span>
            <span className={styles.goldStar}>✳</span>
          </footer>
        </div>

        <div className={styles.back}>
          <div className={styles.backTopBar}>
            <span className={styles.backDecoration}>✳</span>
            <span className={styles.backLabel}>MAISON — SELECTED FOR YOU</span>
            <span className={styles.backDecoration}>✳</span>
          </div>

          <div className={styles.backIcon}>✦</div>

          <h2 className={styles.backTitle}>Radiant Glow Serum</h2>

          <div className={styles.goldDivider}>
            <span className={styles.diamond}>◆</span>
          </div>

          <p className={styles.backDesc}>
            A luxurious formula infused with botanical extracts to restore
            natural radiance and deep hydration.
          </p>

          <div className={styles.backPriceBlock}>
            <span className={styles.backPriceSub}>ACQUISITION</span>
            <data className={styles.backPrice} value="48.00">
              $48.00
            </data>
          </div>

          <div className={styles.actionRow}>
            <button type="button" className={styles.addCartBtn}>
              ADD TO BAG
            </button>

            <button
              type="button"
              className={styles.returnBtn}
              aria-label="بازگشت به روی کارت"
            >
              ↩
            </button>
          </div>

          <footer className={styles.backFooter}>
            BEAUTY IN EVERY DETAIL • CRAFTED WITH PASSION
          </footer>
        </div>
      </div>
    </article>
  );
}

export default Card;
