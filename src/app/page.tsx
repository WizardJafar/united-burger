import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import SnacksSection from "@/components/SnacksSection";
import ComboSection from "@/components/ComboSection";
import Footer from "@/components/Footer";

const BurgerIcon = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
    <path d="M3 11h18c0-4.4-4-8-9-8s-9 3.6-9 8zM2 13h20v1.5c0 .8-.7 1.5-1.5 1.5h-17C2.7 16 2 15.3 2 14.5V13zM3 18h18c0 2.2-4 4-9 4s-9-1.8-9-4z" />
  </svg>
);

const HotdogIcon = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
    <path d="M5 10c0-3.3 3.1-6 7-6s7 2.7 7 6H5zM4 12h16v2H4v-2zM6 16h12l-1 4H7l-1-4z" />
  </svg>
);

const LavashIcon = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 12h16M4 12c0 2 2 6 8 6s8-4 8-6M4 12c0-2 2-6 8-6s8 4 8 6" />
  </svg>
);

const burgers = [
  {
    name: "Klassik",
    type: "Smash Burger",
    description:
      "Bulochka, united sous, tuzlangan bodring, mol go'shti qiyma, pishloq, pomidor",
    price: 46000,
  },
  {
    name: "Qarsildoq piyozli",
    type: "Smash Burger",
    description:
      "Bulochka, united sous, tuzlangan bodring, mol go'shti qiyma, pishloq, pomidor, qarsildoq piyoz",
    price: 53000,
    badge: "TOP",
  },
  {
    name: "United",
    type: "Smash Burger",
    description:
      "Bulochka, united sous, tuzlangan bodring, mol go'shti qiyma, mol go'shtli bekon, pishloq, pomidor",
    price: 59000,
    badge: "HIT",
  },
];

const hotdogs = [
  {
    name: "Klassik",
    type: "Hot-dog",
    description:
      "Bulochka, sosiska, aysberg, pomidor, bodring, united sous, ketchup",
    price: 35000,
  },
  {
    name: "Qarsildoq piyozli",
    type: "Hot-dog",
    description:
      "Bulochka, sosiska, aysberg, pomidor, bodring, united sous, xot-dog uchun sous, krispi piyoz",
    price: 35000,
  },
  {
    name: "United",
    type: "Hot-dog",
    description:
      "Bulochka, sosiska, mayonez, tuzlangan bodring, qarsildoq piyoz, mol go'shtli bekon, united sous",
    price: 43000,
    badge: "TOP",
  },
  {
    name: "Longer",
    type: "Hot-dog",
    description:
      "Bulochka, united sous, ketchup, tuzlangan bodring, yangi bodring, tovuqli stripslar, pomidor, aysberg salati",
    price: 43000,
  },
];

const lavash = [
  {
    name: "Lavash Tovuqli",
    type: "Tovuqli lavash",
    description:
      "Lavash, tovuqli donar, pomidor, bodring, aysberg, oq sous, tomat sousi",
    price: 39000,
  },
  {
    name: "Lavash Mol go'shtli",
    type: "Mol go'shtli lavash",
    description:
      "Lavash, donar go'shti, pomidor, bodring, aysberg, oq sous, tomat sousi",
    price: 43000,
    badge: "TOP",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <div id="menu">
        <MenuSection
          id="burgers"
          title="BURGERLAR"
          icon={<BurgerIcon />}
          items={burgers}
        />
        <MenuSection
          id="hotdogs"
          title="HOT-DOGLAR"
          icon={<HotdogIcon />}
          items={hotdogs}
          dark
        />
        <MenuSection
          id="lavash"
          title="LAVASHLAR"
          icon={<LavashIcon />}
          items={lavash}
        />
      </div>
      <SnacksSection />
      <ComboSection />
      <Footer />
    </>
  );
}
