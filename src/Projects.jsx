
import React, { useEffect, useRef } from 'react';

function Projects() {
  const sectionRef = useRef(null);

  const projects = [
    {
      number: '01',
      title: 'A-Finance',
      category: 'Personal Finance · Web',
      description:
        'Aplikasi pencatatan pemasukan dan pengeluaran keuangan pribadi.',
      status: 'Dalam pengembangan'
    },
    {
      number: '02',
      title: 'SIAKAD',
      category: 'Database · Laravel',
      description:
        'Proyek sistem informasi akademik untuk mengelola data mahasiswa.',
      status: 'Proyek pembelajaran'
    },
    {
      number: '03',
      title: 'Shopee Food',
      category: 'Courier Service',
      description:
        'Konsep halaman aplikasi untuk seorang driver',
      status: 'Proyek Perusahaan'
    }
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
    <section
      className="section projects-section"
      id="projects"
      ref={sectionRef}
    >
      <div className="section-heading projects-heading">
        <div>
          <p className="eyebrow scroll-reveal reveal-left">
            YANG SEDANG SAYA KERJAKAN
          </p>

          <h2 className="scroll-reveal reveal-right">
            Proyek Pilihan<span>.</span>
          </h2>
        </div>

        <p className="project-count scroll-reveal reveal-right">
          03 <span>PROYEK</span>
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <article
            className="project-card scroll-reveal reveal-up"
            key={project.number}
            style={{ transitionDelay: `${index * 150}ms` }}
          >
            <div className="project-top">
              <span className="project-number">
                {project.number}
              </span>

              <span className="project-arrow">↗</span>
            </div>

            <p className="project-category">
              {project.category}
            </p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-status">
              <span></span>
              {project.status}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
