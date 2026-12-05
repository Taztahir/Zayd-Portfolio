import { useState } from 'react';
import './App.css';
import Header from './Header';
import About from './About';
import Projects from './Projects';
import MyService from './MyService';
import Skills from './Skills';
import Work from './Work';
import Contact from './Contact';
import Footer from './Footer';
import ScrollUpButton from './ScrollUpButton';
import Navbar from './Navbar';
import Preloader from './Preloader';
import { useSmoothScroll } from './useSmoothScroll';
import { ToastProvider } from './ToastProvider';
import ThemeSwitcher from './ThemeSwitcher';

function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  useSmoothScroll();

  return (
    <ToastProvider>
      {!preloaderDone && (
        <Preloader onDone={() => setPreloaderDone(true)} />
      )}
      <div className='selection:bg-[#8750F7] sora selection:text-white'>
        <Navbar />
        <Header />
        <About />
        <Skills />
        <Projects />
        <MyService />
        <Work />
        <Contact />
        <Footer />
        <ThemeSwitcher />
        <ScrollUpButton />
      </div>
    </ToastProvider>
  );
}

export default App;

