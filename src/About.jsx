
import React, { useEffect, useRef } from 'react';

function About() {
  const sectionRef = useRef(null);

  const bio =
    'Saya adalah mahasiswa Sistem Informasi yang sedang mempelajari pengembangan aplikasi, pengelolaan basis data, dan teknologi web.';

  const skills = [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'PHP & Laravel',
    'MySQL'
  ];

  useEffect(() => {
    const elements =
      sectionRef.current.querySelectorAll('.scroll-reveal');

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
    <section className="section" id="about" ref={sectionRef}>
      <div className="section-heading">
        <p className="eyebrow scroll-reveal reveal-left">
          KENALI SAYA
        </p>

        <h2 className="scroll-reveal reveal-right">
          Tentang Saya<span>.</span>
        </h2>
      </div>

      <div className="about-grid">
        <div className="about-text scroll-reveal reveal-left">
          <h3>Belajar, berkarya, dan terus berkembang.</h3>

          <p>{bio}</p>

          <p className="availability">
            {skills.length > 0
              ? 'Terus mengembangkan kemampuan di bidang teknologi.'
              : 'Sedang menambahkan kemampuan baru.'}
          </p>
        </div>

        <div className="skills-panel scroll-reveal reveal-right">
          <h3>Skills</h3>

          <div className="skill-list">
            {skills.map((skill, index) => (
              <span
                className="skill-chip scroll-reveal reveal-up"
                key={skill}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <small>0{index + 1}</small> {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
