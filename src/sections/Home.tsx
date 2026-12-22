import Hero from '../sections/Hero';
import About from '../sections/About';
import Products from '../sections/Products';
import WhyChooseUs from '../sections/WhyChooseUs';
import Contact from '../sections/Contact';

export default function Home() {
  return (
    <div className="font-sans text-slate-800">
      <Hero />
      <About />
      <Products />
      <WhyChooseUs />
      <Contact />
    </div>
  );
}