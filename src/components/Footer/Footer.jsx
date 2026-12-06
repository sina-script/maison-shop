import React from "react";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className={styles.footerTop}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            maison<span>.</span>
          </div>

          <p>Beautiful things. Beautiful living.</p>
        </div>

        <div className={styles.footerLinks}>
          <span className={styles.linkTitle}>EXPLORE</span>
          <a href="#">
            Home <span>↗</span>
          </a>
          <a href="#products">
            Collection <span>↗</span>
          </a>
          <a href="#">
            New Arrivals <span>↗</span>
          </a>
        </div>

        <div className={styles.footerLinks}>
          <span className={styles.linkTitle}>FOLLOW US</span>
          <a href="#">
            Instagram <span>↗</span>
          </a>
          <a href="#">
            Pinterest <span>↗</span>
          </a>
          <a href="#">
            Contact <span>↗</span>
          </a>
        </div>

        <div className={styles.footerMessage}>
          <span>OUR PHILOSOPHY</span>
          <h3>
            Less, but
            <br />
            <i>better.</i>
          </h3>
          <div className={styles.goldLine}></div>
          <p>
            Thoughtfully curated.
            <br />
            Beautifully made.
          </p>
        </div>
      </div>

      <div className={styles.footerMiddle}>
        <span>✦</span>
        <p>MADE WITH LOVE & SIMPLICITY</p>
        <span>✦</span>
      </div>

      <div className={styles.footerBottom}>
        <span>© 2026 MAISON STUDIO</span>

        <div className={styles.bottomLinks}>
          <a href="#">PRIVACY</a>
          <a href="#">TERMS</a>
        </div>

        <a href="#" className={styles.backTop}>
          BACK TO TOP <span>↑</span>
        </a>
      </div>
    </footer>
  );
}

export default Footer;
