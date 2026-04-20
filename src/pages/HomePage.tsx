import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Nav } from '../components/Nav';
import { Hero } from '../components/Hero';
import { MarqueeStrip } from '../components/MarqueeStrip';
import { StagesGrid } from '../components/StagesGrid';
import { RestaurantVsCustomer } from '../components/RestaurantVsCustomer';
import { HostsGrid } from '../components/HostsGrid';
import { Partners } from '../components/Partners';
import { VideoPlaceholder } from '../components/VideoPlaceholder';
import { Testimonials } from '../components/Testimonials';
import { FAQ } from '../components/FAQ';
import { ContactForm } from '../components/ContactForm';
import { Footer } from '../components/Footer';

export function HomePage() {
  const { hash } = useLocation();

  // Scroll to hash target when a /#section link is followed.
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      // Defer so the section is mounted.
      const t = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
      return () => window.clearTimeout(t);
    }
  }, [hash]);

  return (
    <>
      <Nav />
      <Hero />
      <MarqueeStrip />
      <StagesGrid />
      <RestaurantVsCustomer />
      <HostsGrid />
      <Partners />
      <VideoPlaceholder />
      <Testimonials />
      <FAQ />
      <ContactForm />
      <Footer variant="home" />
    </>
  );
}
