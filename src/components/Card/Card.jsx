
import React from "react";
import styles from "./Card.module.css";

const products = [
  {
    id: "01",
    name: "Ocean Sneakers",
    category: "ESSENTIAL COLLECTION",
    price: "$129",
    label: "BESTSELLER",
    color: "blue",
    description: "Everyday elegance, made for you.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
  },
  {
    id: "02",
    name: "Classic Bag",
    category: "TIMELESS COLLECTION",
    price: "$189",
    label: "NEW ARRIVAL",
    color: "gold",
    description: "A timeless piece of beauty.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800"
  },
  {
    id: "03",
    name: "Ocean Watch",
    category: "MINIMAL COLLECTION",
    price: "$249",
    label: "EXCLUSIVE",
    color: "sky",
    description: "Timeless by nature.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"
  },
  {
    id: "04",
    name: "Soft Elegance",
    category: "SUMMER COLLECTION",
    price: "$159",
    label: "LIMITED",
    color: "cream",
    description: "Made for beautiful days.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800"
  },
  {
    id: "05",
    name: "Vintage Camera",
    category: "CREATIVE COLLECTION",
    price: "$329",
    label: "EDITOR'S PICK",
    color: "blue",
    description: "Keep your beautiful moments.",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800"
  },
  {
    id: "06",
    name: "Blue Essence",
    category: "BEAUTY COLLECTION",
    price: "$99",
    label: "SIGNATURE",
    color: "gold",
    description: "A little touch of luxury.",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800"
  }
];

export default function Card() {
  return (
    <section className={styles.products}>

      {products.map((product) => (
        <article className={styles.card} key={product.id}>

          <div className={styles.cardInner}>

            {/* FRONT */}

            <div className={styles.front}>

              <div className={styles.imageWrapper}>

                <img
                  src={product.image}
                  alt={product.name}
                  className={styles.image}
                />

                <span className={`${styles.badge} ${styles[product.color]}`}>
                  ✦ {product.label}
                </span>

                <span className={styles.number}>
                  {product.id}
                </span>

                <div className={styles.imageOverlay}>
                  <span>DISCOVER BEAUTY ↗</span>
                </div>

              </div>

              <div className={styles.info}>

                <div className={styles.productDetails}>
                  <span className={styles.category}>
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>
                </div>

                <div className={styles.price}>
                  {product.price}
                </div>

              </div>

              <div className={styles.cardBottom}>
                <span>MAISON SELECTION</span>
                <span>✳</span>
              </div>

            </div>

            {/* BACK */}

            <div className={styles.back}>

              <div className={styles.backDecoration}>
                ✳
              </div>

              <span className={styles.backLabel}>
                MAISON — SELECTED FOR YOU
              </span>

              <h3>
                {product.name.split(" ")[0]}
                <br />
                <i>{product.name.split(" ").slice(1).join(" ")}</i>
              </h3>

              <div className={styles.backLine}></div>

              <p>{product.description}</p>

              <strong>{product.price}</strong>

              <span className={styles.backFooter}>
                BEAUTY IN EVERY DETAIL
              </span>

            </div>

          </div>

        </article>
      ))}

    </section>
  );
}
