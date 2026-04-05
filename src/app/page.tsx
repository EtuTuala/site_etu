import Navbar from '@/components/Navbar/Navbar';
import Hero from '@/components/Hero/Hero';
import MarqueeTicker from '@/components/MarqueeTicker/MarqueeTicker';
import AboutServices from '@/components/AboutServices/AboutServices';
import WorksPortfolio from '@/components/WorksPortfolio/WorksPortfolio';
import Testimonials from '@/components/Testimonials/Testimonials';
import Articles from '@/components/Articles/Articles';
import Faq from '@/components/Faq/Faq';
import CallToAction from '@/components/CallToAction/CallToAction';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarqueeTicker />
        <AboutServices />
        <WorksPortfolio />
        <Testimonials />
        <Articles />
        <Faq />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
