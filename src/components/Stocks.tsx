"use client";

import styles from "./Stocks.module.css";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

type Stock = {
  symbol: string;
  base: number;
  volatility: number;
  type?: "equity" | "index";
};

const STOCKS: Stock[] = [
  // Indices
  { symbol: "S&P 500", base: 4850, volatility: 0.6, type: "index" },
  { symbol: "DOW", base: 38200, volatility: 0.4, type: "index" },
  { symbol: "NASDAQ", base: 15400, volatility: 0.7, type: "index" },

  // Equities
  { symbol: "AAPL", base: 185, volatility: 1.2 },
  { symbol: "TSLA", base: 240, volatility: 2.5 },
  { symbol: "NVDA", base: 520, volatility: 3.1 },
];

function pseudoRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x); // 0..1
}

function formatNumber(value: number | string, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number(value));
}

function generateStockPrice(stock: Stock) {
  const now = new Date();

  const minuteBlock =
    now.getFullYear() * 1_000_000 +
    now.getMonth() * 10_000 +
    now.getDate() * 100 +
    now.getHours() * 10 +
    now.getMinutes();

  const seed = minuteBlock + stock.base;
  const rand = pseudoRandom(seed) - 0.5;

  const multiplier = stock.type === "index" ? 0.25 : 1;
  const change = rand * stock.volatility * multiplier;

  const price = stock.base + change;

  return {
    price: price.toFixed(2),
    change,
  };
}

export default function Stocks() {
  return (
    <div className={styles.stocks}>
      {STOCKS.map((stock) => {
        const data = generateStockPrice(stock);
        const up = data.change >= 0;

        return (
          <div key={stock.symbol} className={styles.stock}>
            <span className={styles.symbol}>{stock.symbol}</span>
            <div className={styles.num}>
              <span className={styles.price}>
                ${formatNumber(data.price, stock.type === "index" ? 0 : 2)}
              </span>

              <span
                className={`${styles.delta} ${up ? styles.up : styles.down}`}
              >
                {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
