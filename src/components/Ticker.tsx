"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import styles from "./Ticker.module.css";

type TickerProps = {
  items: string[];
  speed?: number; // pixels per second
};

export default function Ticker({ items, speed = 80 }: TickerProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!trackRef.current) return;
    setWidth(trackRef.current.scrollWidth / 2);
  }, [items]);

  return (
    <div className={styles.ticker}>
      <motion.div
        ref={trackRef}
        className={styles.track}
        animate={{ x: [-0, -width] }}
        transition={{
          duration: width / speed,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className={styles.item}>
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
