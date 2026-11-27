"use client";

import React from "react";
import styles from "./LottieScroll.module.css";

export function LottieScroll() {
  const handleScrollClick = () => {
    const target = document.getElementById("expertise");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
    }
  };

  return (
    <button
      type="button"
      className={styles.scrollCueWrapper}
      onClick={handleScrollClick}
      title="Scroll to explore"
      aria-label="Scroll down to technical expertise section"
      data-string="magnetic"
      data-string-strength="0.3"
      data-string-radius="60"
    >
      <div className={styles.mouseCapsule} aria-hidden="true">
        <span className={styles.wheelDiode} />
      </div>
      <span className={styles.telemetryTicker}>
        <span>SCROLL TO DESCEND</span>
        <span className={styles.arrowChevron}>▼</span>
      </span>
    </button>
  );
}
