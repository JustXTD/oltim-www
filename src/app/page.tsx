import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Kamienica } from "@/components/Kamienica";
import { Vision } from "@/components/Vision";
import { Location } from "@/components/Location";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Kamienica />
        <Vision />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
