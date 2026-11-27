"use client";

import { motion, useReducedMotion } from "framer-motion";
import Artwork from "@/components/Artwork";
import ProofOfWorkSection from "@/components/ProofOfWorkSection";
import SiteShell, { ArrowIcon } from "@/components/SiteShell";
import { about, education, experiences, featuredProjects } from "@/lib/portfolio-data";

function SectionHeading({ children }: { children: string }) {
  return (
    <div className="mobile-section-heading">
      <h2>{children}</h2>
    </div>
  );
}

function TechnologyList({ technologies }: { technologies: string[] }) {
  return (
    <ul className="technology-list" aria-label="Technologies used">
      {technologies.map((technology) => (
        <li key={technology}><span>{technology}</span></li>
      ))}
    </ul>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="content-section" aria-label="Work experience">
      <SectionHeading>Experience</SectionHeading>
      <ol className="entry-list experience-list">
        {experiences.map((item) => (
          <li className="experience-item" key={`${item.company}-${item.date}`}>
            <article className="entry-grid">
              <time className="entry-date">{item.date}</time>
              <div className="entry-copy">
                <h3 className="entry-title">
                  {item.companyUrl ? (
                    <a href={item.companyUrl} target="_blank" rel="noreferrer noopener">
                      <span className="link-hit-area" />
                      <span>{item.role} · {item.company}<ArrowIcon /></span>
                    </a>
                  ) : (
                    <>{item.role} · {item.company}</>
                  )}
                </h3>
                <ul className="entry-highlights">
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

function EducationSection() {
  return (
    <section id="education" className="content-section" aria-label="Education">
      <SectionHeading>Education</SectionHeading>
      <ol className="entry-list experience-list">
        <li className="experience-item">
          <article className="entry-grid">
            <span className="entry-date">{education.stage}</span>
            <div className="entry-copy">
              <h3 className="entry-title">{education.degree}</h3>
              <p className="role-progression">{education.institution}</p>
              <ul className="entry-highlights">
                {education.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </div>
          </article>
        </li>
      </ol>
      <a
        className="text-link resume-link"
        href="https://docs.google.com/document/d/1WsQ094T8i_M6DgQkzDClhAJS9R2woiFY/edit?usp=sharing&ouid=117186758166197760608&rtpof=true&sd=true"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="View Full Résumé ↗"
      >
        <span>View Full Résumé</span><ArrowIcon />
      </a>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="content-section" aria-label="Featured projects">
      <SectionHeading>Projects</SectionHeading>
      <ul className="entry-list project-list">
        {featuredProjects.map((project) => (
          <li className="project-item" key={project.name}>
            <article className="project-grid">
              <a className="project-art-link" href={project.liveDemo} target="_blank" rel="noreferrer noopener" aria-label={`Open ${project.name} live demo`}>
                <Artwork variant={project.imageVariant} alt={project.imageAlt} />
              </a>
              <div className="project-copy">
                <h3 className="entry-title">
                  <a href={project.liveDemo} target="_blank" rel="noreferrer noopener">
                    {project.name}<ArrowIcon />
                  </a>
                </h3>
                <p className="entry-description">{project.description}</p>
                <TechnologyList technologies={project.technologies} />
                <div className="project-links">
                  <a className="text-link" href={project.github} target="_blank" rel="noreferrer noopener">
                    GitHub<ArrowIcon />
                  </a>
                  <a className="text-link" href={project.liveDemo} target="_blank" rel="noreferrer noopener">
                    Live Demo<ArrowIcon />
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <a className="text-link archive-link" href="/archive">
        <span>View Full Project Archive</span><ArrowIcon />
      </a>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="content-section contact-section" aria-label="Contact">
      <SectionHeading>Contact</SectionHeading>
    </section>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  return (
    <SiteShell>
      <section id="about" className="content-section" aria-label="About">
        <SectionHeading>About</SectionHeading>
        <div className="about-copy">
          {about.map((paragraph, index) => (
            <motion.p
              key={paragraph}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : index * 0.06 }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </section>
      <ExperienceSection />
      <EducationSection />
      <ProjectsSection />
      <ProofOfWorkSection />
      <ContactSection />
    </SiteShell>
  );
}
