
import React from 'react';
import Header from './Header';
import About from './About';
import Projects from './Projects';

function App() {
  useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        } else {
          entry.target.classList.remove('active');
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll('.reveal, .reveal-right').forEach((element) => {
    observer.observe(element);
  });

  return () => observer.disconnect();
}, []);
  return (
    <>
      <Header />
      <main className="container">
        <About />
        <Projects />
        <footer className="footer">
          © {new Date().getFullYear()} Alfi Syahrin. Dibuat dengan React.
        </footer>
      </main>
    </>
  );
}

export default App;
import { useEffect } from 'react';