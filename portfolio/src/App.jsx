import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Contacts from "@/components/sections/Contacts";

// Space background: nebula glow and drifting, twinkling stars.
// The "camera" only pans left and right.
function SpaceBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="space-nebula" />

      <div className="space-sky">
        <div className="star-layer stars-dim" />
        <div className="star-layer stars-twinkle-a" />
        <div className="star-layer stars-twinkle-b" />
        <div className="star-layer stars-bright" />
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="relative min-h-svh">
      <SpaceBackground />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contacts />
      </main>

      <Footer />
    </div>
  );
}

export default App;
