import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { BsGithub, BsLinkedin, BsTwitterX } from "react-icons/bs";
import Navbar from "../Components/Navbar";
import { links, profile, projects, skills } from "../data/content";

function Home() {
  const year = new Date().getFullYear();
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.replace("#", "");
    if (!id) return;
    document.getElementById(id)?.scrollIntoView();
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-100">
      <Navbar />

      <main className="mx-auto w-[min(720px,92%)] pb-20">
        <section id="intro" className="scroll-mt-24 pt-16 md:pt-24">
          <p className="text-sm text-neutral-500">{profile.role}</p>
          <h1 className="mt-3 text-4xl font-medium tracking-tight text-white md:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-neutral-400 md:text-lg">
            {profile.bio}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-neutral-200 transition-colors hover:border-white/40"
            >
              Contact
            </a>
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 border-t border-white/10 pt-14 mt-16">
          <h2 className="text-sm uppercase tracking-[0.18em] text-neutral-500">
            Projects
          </h2>
          <ul className="mt-6 divide-y divide-white/10">
            {projects.map((project) => (
              <li key={project.title}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="text-base text-white transition-colors group-hover:text-neutral-300">
                    {project.title}
                  </span>
                  <span className="text-sm text-neutral-500 sm:text-right">
                    {project.description}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="scroll-mt-24 border-t border-white/10 pt-14 mt-8">
          <h2 className="text-sm uppercase tracking-[0.18em] text-neutral-500">
            Skills
          </h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.group}>
                <h3 className="text-sm text-white">{group.group}</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-400">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="scroll-mt-24 border-t border-white/10 pt-14 mt-14">
          <h2 className="text-sm uppercase tracking-[0.18em] text-neutral-500">
            Education
          </h2>
          <p className="mt-6 text-sm leading-6 text-neutral-400">
            Education details will be added here.
          </p>
        </section>

        <section id="resume" className="scroll-mt-24 border-t border-white/10 pt-14 mt-14">
          <h2 className="text-sm uppercase tracking-[0.18em] text-neutral-500">
            Resume
          </h2>
          <p className="mt-6 text-sm leading-6 text-neutral-400">
            The resume file is not available yet.
          </p>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-white/10 pt-14 mt-14">
          <h2 className="text-sm uppercase tracking-[0.18em] text-neutral-500">
            Contact
          </h2>
          <ul className="mt-6 flex flex-col gap-3 text-sm">
            <li>
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-neutral-200 transition-colors hover:text-white"
              >
                <BsGithub aria-hidden="true" />
                GitHub
              </a>
            </li>
            <li>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-neutral-200 transition-colors hover:text-white"
              >
                <BsLinkedin aria-hidden="true" />
                LinkedIn
              </a>
            </li>
            <li>
              <span
                className="inline-flex items-center gap-2 text-neutral-500"
                aria-label="X, coming soon"
              >
                <BsTwitterX aria-hidden="true" />
                <span>Coming soon</span>
              </span>
            </li>
          </ul>
        </section>
      </main>

      <footer className="mx-auto flex w-[min(720px,92%)] border-t border-white/10 py-6 text-xs text-neutral-600">
        krish858 © {year}
      </footer>
    </div>
  );
}

export default Home;
