import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Stats from "./components/Stats";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import Loader from "./components/Loader";
import WhatsAppFab from "./components/WhatsAppFab";

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      <Loader />
      <CustomCursor />
      <WhatsAppFab />

      {/* Global gradient backdrop */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(255,107,53,0.06), transparent 60%), radial-gradient(ellipse 60% 40% at 50% 100%, rgba(59,130,246,0.04), transparent 60%)",
        }}
      />

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Experience />
        <Services />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
