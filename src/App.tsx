import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import MarbleBanner from './components/MarbleBanner';
import FeaturedProducts from './components/FeaturedProducts';
import About from './components/About';
import Stores from './components/Stores';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#F8F6F2]">
      <Navbar />
      <Hero />
      <CategoryGrid />
      <MarbleBanner />
      <FeaturedProducts />
      <About />
      <Stores />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
