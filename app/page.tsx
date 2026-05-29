import HeroSection from "./components/HeroSection";
import MobileShowcase from "./components/MobileShowcase";
import AppDevelopment from "./components/AppDevelopment";
export default function Home() {
  return (
    <main style={{ overflowX: "hidden" }}>
      <HeroSection />
      <AppDevelopment />

      <MobileShowcase/>
    </main>
  );
}


