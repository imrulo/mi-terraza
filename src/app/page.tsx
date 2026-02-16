import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Concept from '@/components/Concept';
import Menu from '@/components/Menu';
import Music from '@/components/Music';
import Art from '@/components/Art';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Concept />
      <Menu />
      <Music />
      <Art />
      <Footer />
    </main>
  );
}
