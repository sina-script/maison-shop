
import React from "react";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>

      <div className={styles.logo}>
        maison<span>.</span>
      </div>

      <nav className={styles.nav}>
        <a href="#">Home</a>
        <a href="#products">Collection</a>
        <a href="#footer">Contact</a>
      </nav>

      <div className={styles.right}>
        <span className={styles.language}>EN / US</span>

        <a href="#" className={styles.bag}>
          BAG <span>(00)</span>
          <span className={styles.arrow}>↗</span>
        </a>
      </div>

    </header>
  );
}

export default Header;
