import { NovaProvider } from "@/controllers/NovaProvider";
import Header from "@/views/layout/Header";
import Footer from "@/views/layout/Footer";
import ToothCanvas from "@/views/three/ToothCanvas";
import Hero from "@/views/sections/Hero";
import About from "@/views/sections/About";
import Treatments from "@/views/sections/Treatments";
import Doctors from "@/views/sections/Doctors";
import FirstVisit from "@/views/sections/FirstVisit";
import Stories from "@/views/sections/Stories";
import Faq from "@/views/sections/Faq";
import Booking from "@/views/sections/Booking";

export default function Home() {
  return (
    <NovaProvider>
      <ToothCanvas />
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Treatments />
        <Doctors />
        <FirstVisit />
        <Stories />
        <Faq />
        <Booking />
      </main>
      <Footer />
    </NovaProvider>
  );
}
