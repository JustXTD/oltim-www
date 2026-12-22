import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Statement } from "@/components/Statement";
import { About } from "@/components/About";
import { Kamienica } from "@/components/Kamienica";
import { Vision } from "@/components/Vision";
import { Location } from "@/components/Location";
import { Partners } from "@/components/Partners";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Statement />
        <About />
        <Kamienica />
        <Vision />
        <Location />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
