"use client";

import styles from "./Weather.module.css";
import { Sun, Cloud, CloudRain, Wind, CloudFog } from "lucide-react";

type City = {
  name: string;
  latitude: number;
};

const CITIES: City[] = [
  { name: "New York", latitude: 40.7 },
  { name: "Chicago", latitude: 41.8 },
  { name: "London", latitude: 51.5 },
  { name: "Tokyo", latitude: 35.6 },
];

const CONDITIONS = ["Clear", "Cloudy", "Rain", "Wind", "Fog"] as const;

const CONDITION_ICONS = {
  Clear: Sun,
  Cloudy: Cloud,
  Rain: CloudRain,
  Wind: Wind,
  Fog: CloudFog,
} as const;

function pseudoRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x); // 0..1
}

function getSeason(month: number, latitude: number) {
  const north = latitude > 0;
  if (north) {
    if (month <= 1 || month === 11) return "Winter";
    if (month <= 4) return "Spring";
    if (month <= 7) return "Summer";
    return "Fall";
  } else {
    if (month <= 1 || month === 11) return "Summer";
    if (month <= 4) return "Fall";
    if (month <= 7) return "Winter";
    return "Spring";
  }
}

function fToC(f: number) {
  return Math.round((f - 32) * (5 / 9));
}

function generateWeather(city: City) {
  const now = new Date();
  const month = now.getMonth();
  const hourBlock = Math.floor(now.getHours() / 6);
  const seed = month * 100 + hourBlock * 10 + city.latitude;

  const rand = pseudoRandom(seed);
  const condition = CONDITIONS[Math.floor(rand * CONDITIONS.length)];

  let tempBase = 60;
  const season = getSeason(month, city.latitude);

  if (season === "Winter") tempBase -= 20;
  if (season === "Summer") tempBase += 20;

  const tempF = Math.round(tempBase + rand * 10 - 5);
  const tempC = fToC(tempF);

  return { condition, tempF, tempC };
}

export default function Weather() {
  return (
    <div className={styles.weather}>
      {CITIES.map((city) => {
        const weather = generateWeather(city);
        const Icon = CONDITION_ICONS[weather.condition];

        return (
          <div key={city.name} className={styles.weatherCity}>
            <div>
              <span className={styles.weatherCond}>{weather.condition}</span>
              {", "}
              <span className={styles.weatherTemp}>
                {weather.tempF}°F / {weather.tempC}°C
              </span>
            </div>
            <Icon size={40} strokeWidth={1} />
          </div>
        );
      })}
    </div>
  );
}
