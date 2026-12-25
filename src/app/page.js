import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Mediation from '@/components/Mediation';
import WhyUs from '@/components/WhyUs';
import Training from '@/components/Training';
import Practitioner from '@/components/Practitioner';
import Office from '@/components/Office';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Μετάβαση στο περιεχόμενο
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Mediation />
        <WhyUs />
        <Training />
        <Practitioner />
        <Office />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
