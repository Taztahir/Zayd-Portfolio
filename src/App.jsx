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

function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  useSmoothScroll();

  return (
    <>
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
        <ScrollUpButton />
      </div>
    </>
  );
}

export default App;

