import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Gaming from './components/Gaming';
import Channel from './components/Channel';
import Experience from './components/Experience';
import GamingProfiles from './components/GamingProfiles';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import CrazyBackground from './components/CrazyBackground';
import EasterEgg from './components/EasterEgg';
import Starfield from './components/Starfield';
import ScanlineOverlay from './components/ScanlineOverlay';
import NeonCursor from './components/NeonCursor';

function App() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="min-h-screen bg-ink transition-colors duration-300 relative selection:bg-cyan selection:text-black">
      <Starfield />
      <CrazyBackground />
      <ScanlineOverlay />
      <NeonCursor />
      <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
      <main className="relative z-10">
        <Hero />
        <About />
        <Gaming />
        <Channel />
        <Experience />
        <GamingProfiles />
        <Contact />
      </main>
      <Footer />
      <EasterEgg />
    </div>
  );
}

export default App;