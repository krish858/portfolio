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
    <div className="flex min-h-screen flex-col bg-[#0a0a0a] text-neutral-100">
      <Navbar />

      <div className="flex flex-1 flex-col justify-center">
      <main className="mx-auto w-[min(1080px,92%)] py-5 md:py-6">
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(260px,0.7fr)]">
          <div className="grid gap-4">
            <section
              id="intro"
              className="scroll-mt-20 rounded-2xl border border-white/10 bg-[#141414] p-5 md:p-6"
            >
              <p className="text-sm text-neutral-400">{profile.role}</p>
              <h1 className="mt-1 text-4xl font-medium tracking-tight text-white">
                {profile.name}
              </h1>
              <p className="mt-3 max-w-xl text-base leading-7 text-neutral-300">
                {profile.bio}
              </p>
            </section>

            <section id="projects" className="scroll-mt-20">
              <h2 className="mb-3 text-xs uppercase tracking-[0.16em] text-neutral-500">
                Projects
              </h2>
              <div className="grid gap-3 sm:grid-cols-3 sm:items-stretch">
                {projects.map((project) => (
                  <a
                    key={project.title}
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#141414] px-4 py-3 transition-colors hover:border-white/25"
                  >
                    <h3 className="text-sm font-medium text-white">{project.title}</h3>
                    <p className="mt-1 text-sm leading-5 text-neutral-400">{project.description}</p>
                  </a>
                ))}
              </div>
            </section>
          </div>

          <aside className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <section
              id="contact"
              className="scroll-mt-20 rounded-2xl border border-white/10 bg-[#141414] p-4"
            >
              <h2 className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                Contact
              </h2>
              <ul className="mt-3 flex flex-col gap-2 text-sm">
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
                    Coming soon
                  </span>
                </li>
              </ul>
            </section>

            <section
              id="education"
              className="scroll-mt-20 rounded-2xl border border-white/10 bg-[#141414] p-4"
            >
              <h2 className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                Education
              </h2>
              <p className="mt-2 text-sm text-neutral-400">Details will be added here.</p>
            </section>

            <section
              id="resume"
              className="scroll-mt-20 rounded-2xl border border-white/10 bg-[#141414] p-4"
            >
              <h2 className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                Resume
              </h2>
              <p className="mt-2 text-sm text-neutral-400">File not available yet.</p>
            </section>
          </aside>
        </div>

        <section
          id="skills"
          className="mt-4 scroll-mt-20 rounded-2xl border border-white/10 bg-[#141414] p-4 md:p-5"
        >
          <h2 className="text-xs uppercase tracking-[0.16em] text-neutral-500">Skills</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group) => (
              <div key={group.group}>
                <h3 className="text-sm text-white">{group.group}</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-neutral-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto w-[min(1080px,92%)] pb-5 text-xs text-neutral-600">
        krish858 © {year}
      </footer>
      </div>
    </div>
  );
}

export default Home;
