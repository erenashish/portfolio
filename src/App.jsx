import React, { useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStats from './components/MarqueeStats';
import About from './components/About';
import NowBuilding from './components/NowBuilding';
import ThinkingSection from './components/ThinkingSection';
import Projects from './components/Projects';
import EarlierBuilds from './components/EarlierBuilds';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isDark, setIsDark] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="bg-dot-grid min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[#c1ff3b] selection:text-[#0a0c0a]">
      {loading && <Preloader onDone={() => setLoading(false)} />}
      <Navbar isDark={isDark} toggleTheme={() => setIsDark((prev) => !prev)} />
      <main>
        <Hero />
        <MarqueeStats />
        <About />
        <NowBuilding />
        <ThinkingSection />
        <Projects />
        <EarlierBuilds />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
