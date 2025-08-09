import About from '@/components/sections/about';
import AiProTips from '@/components/sections/ai-pro-tips';
import Contact from '@/components/sections/contact';
import Cta from '@/components/sections/cta';
import Footer from '@/components/sections/footer';
import Header from '@/components/sections/header';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import Testimonials from '@/components/sections/testimonials';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Cta />
        <AiProTips />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
