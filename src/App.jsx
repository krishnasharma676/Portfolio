import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Home from './sections/Home';
import About from './sections/About';
import Resume from './sections/Resume';
import Portfolio from './sections/Portfolio';
import Footer from './sections/Footer';
import Contact from './sections/Contact';

const sectionIds = ['home', 'about', 'resume', 'portfolio', 'contact'];

function App() {
  const [activeSection, setActiveSection] = useState(1);
  const sectionRefs = useRef({});

  useEffect(() => {
    sectionIds.forEach((id) => {
      sectionRefs.current[id] = document.getElementById(id);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const currentId = sectionIds.findIndex(id => id === entry.target.id);
            setActiveSection(currentId + 1);
          }
        });
      },
      {
        threshold: 0.6,
      }
    );

    sectionIds.forEach((id) => {
      if (sectionRefs.current[id]) {
        observer.observe(sectionRefs.current[id]);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar active={activeSection} setActive={setActiveSection} />
      <Home />
      <About />
      <Resume />
      <Portfolio />
      <Contact />
      <Footer/>
    </>
  );
}

export default App;
