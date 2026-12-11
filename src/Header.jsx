
import React, { useEffect, useRef } from 'react';
import profil from './assets/profil.jpg';

function Header() {
  const headerRef = useRef(null);

  const name = 'Alfi Syahrin Ikhlasifirly';
  const tagline =
    'Mahasiswa Sistem Informasi yang tertarik pada teknologi pengembangan web.';

  useEffect(() => {
    const elements =
      headerRef.current.querySelectorAll('.scroll-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          } else {
            entry.target.classList.remove('show');
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="hero" id="home" ref={headerRef}>
      <nav className="navbar container">
        <a className="brand scroll-reveal reveal-left" href="#home">
          Curriculum Vitae<span>.</span>
        </a>

        <div className="nav-links scroll-reveal reveal-right">
          <a href="#about">Tentang</a>
          <a href="#projects">Proyek</a>
        </div>
      </nav>

      <div className="hero-content container">
        <img
          src={profil}
          alt="Foto Alfi"
          className="profile-photo scroll-reveal reveal-left"
        />

        <div className="hero-copy">
          <p className="eyebrow scroll-reveal reveal-left">
            HALO, SAYA
          </p>

          <h1 className="scroll-reveal reveal-right">
            {name}
          </h1>

          <p className="tagline scroll-reveal reveal-left">
            {tagline}
          </p>

          <a
            className="primary-button scroll-reveal reveal-up"
            href="#projects"
          >
            Lihat Proyek <span>↗</span>
          </a>
        </div>
      </div>

      <div className="hero-orb orb-one"></div>
      <div className="hero-orb orb-two"></div>
    </header>
  );
}

export default Header;
