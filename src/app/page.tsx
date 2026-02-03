import styles from "./page.module.css";
import WorldClock from "@/components/WorldClock";
import Weather from "@/components/Weather";
import Stocks from "@/components/Stocks";
import Ticker from "@/components/Ticker";
import Image from "next/image";
import ProductCarousel from "@/components/ProductCarousel";
import Audio from "@/components/Audio";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.top}>
          <Image
            src="/artisan-diag-wht.png"
            alt="Logo"
            width={250}
            height={200}
          />
          <div className={styles.micro}>
            <WorldClock />
            <Weather />
          </div>
        </div>

        <div className={styles.left}>
          <ProductCarousel
            products={[
              {
                image: "/products/grooming-cream.png",
                name: "Grooming Cream",
                stat: "All-purpose · Light shine",
                price: "$28",
              },
              {
                image: "/products/cream-pomade.png",
                name: "Pomade",
                stat: "Medium hold · Natural finish",
                price: "$26",
              },
            ]}
          />
        </div>

        <div className={styles.right}>
          <Stocks />

          <Audio src="/audio/ambience.mp3" />
        </div>

        <div className={styles.bottom}>
          <Ticker
            items={[
              "WALK-INS WELCOME • GOOD CONVERSATION GUARANTEED",
              "FRESH CUTS • SHARP LINES • NO RUSH",
              "NEIGHBORHOOD SHOP • REAL BARBERS • EVERY DAY",
            ]}
          />
        </div>
      </main>
      <footer className={styles.footer}>
        The House of Artisan Barber is located at{" "}
        <em>331 E 81st St, New York, NY 10028</em>. Call us at{" "}
        <em>+1 (917) 388-3554</em> to make an appointment.
      </footer>
    </div>
  );
}
