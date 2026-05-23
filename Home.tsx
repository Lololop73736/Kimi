import { useLenis } from '@/hooks/useLenis';
import Navigation from '@/sections/Navigation';
import Hero from '@/sections/Hero';
import AboutGeo from '@/sections/AboutGeo';
import Characters from '@/sections/Characters';
import LiyueGallery from '@/sections/LiyueGallery';
import GeoBanner from '@/sections/GeoBanner';
import Footer from '@/sections/Footer';

export default function Home() {
  useLenis();

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AboutGeo />
        <Characters />
        <LiyueGallery />
        <GeoBanner />
      </main>
      <Footer />
    </>
  );
}
