import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Filler from "@/components/Filler";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Filler />
      <Work />
      <About />
      <Contact />
    </main>
  );
}
