import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Training } from "@/components/Training";
import { Blog } from "@/components/Blog";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <div className="min-h-dvh">
      <Navbar />
      <main>
        <Hero />
        <Services />
        {/* <Training /> */}
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
