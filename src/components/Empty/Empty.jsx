import React from "react";
import styles from "./Empty.module.css";

function Empty() {
  return (
    <div className={styles.emptyWrapper}>
      <div className={styles.emptyCard}>
        <div className={styles.glowOrb} />
        <div className={styles.glowOrbSecondary} />

        <div className={styles.emblem}>
          <div className={styles.ringOuter} />
          <div className={styles.ringInner} />
          <span className={styles.sparkleTop}>✦</span>
          <span className={styles.sparkleBottom}>✦</span>
          <span className={styles.icon}>⌕</span>
        </div>

        <span className={styles.eyebrow}>COLLECTION • 2026</span>

        <h2 className={styles.title}>
          No Treasures <i>Found</i>
        </h2>

        <div className={styles.divider}>
          <span className={styles.dividerLine} />
          <span className={styles.dividerDiamond}>◆</span>
          <span className={styles.dividerLine} />
        </div>

        <p className={styles.subtitle}>
          It seems nothing in our curated selection matches your current search.
          Try a different keyword to uncover something timeless.
        </p>
      </div>
    </div>
  );
}

export default Empty;
