import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Process } from "@/components/sections/Process";
import { Tech } from "@/components/sections/Tech";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";
import { Footer } from "@/components/sections/Footer";
import { CursorEffect } from "@/components/ui/CursorEffect";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

export default function Home() {
  return (
    <div className="page-sheet guides mx-auto max-w-[1280px] min-h-screen">
      <CursorEffect />
      <Navbar />
      <ScrollToTop />
      <main className="relative z-[1]">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Experience />
        <Process />
        <Tech />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
