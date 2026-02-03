"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./ProductCarousel.module.css";

type Product = {
  image: string;
  name: string;
  price?: string;
  stat?: string;
};

type ProductCarouselProps = {
  products: Product[];
  interval?: number;
};

export default function ProductCarousel({
  products,
  interval = 4000,
}: ProductCarouselProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (products.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % products.length);
    }, interval);

    return () => clearInterval(timer);
  }, [products.length, interval]);

  const product = products[index];

  return (
    <div className={styles.carousel}>
      <div className={styles.viewport}>
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className={styles.slide}
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -60, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className={styles.imageWrapper}>
              <img src={product.image} alt={product.name} />
            </div>

            <div className={styles.meta}>
              <h4>{product.name}</h4>
              {product.stat && (
                <p className={styles.stat}>{product.stat}</p>
              )}
              {product.price && (
                <p className={styles.price}>{product.price}</p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className={styles.cta}>Shop now at artisanbarber.com</div>
    </div>
  );
}
