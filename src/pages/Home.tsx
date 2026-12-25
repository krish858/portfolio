import { BsEnvelope, BsFileEarmarkPdf, BsGithub, BsLinkedin, BsTwitterX } from "react-icons/bs";
import { links, profile, projects, skills } from "../data/content";

function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a] text-neutral-100">
      <div className="flex flex-1 flex-col justify-center">
        <main className="mx-auto w-[min(1080px,92%)] py-5 md:py-6">
          <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(260px,0.7fr)]">
            <div className="grid gap-4">
              <section
                id="intro"
                className="rounded-2xl border border-white/10 bg-[#141414] p-5 md:p-6"
              >
                <h1 className="text-4xl font-medium tracking-tight text-white">
                  {profile.name}
                </h1>
                <p className="mt-3 max-w-xl text-base leading-7 text-neutral-300">
                  {profile.bio}
                </p>
              </section>

              <section id="projects">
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
                      <p className="mt-1 text-sm leading-5 text-neutral-400">
                        {project.description}
                      </p>
                    </a>
                  ))}
                </div>
              </section>
            </div>

            <aside className="flex h-full min-h-0">
              <section className="flex h-full w-full flex-col rounded-2xl border border-white/10 bg-[#141414] p-4">
                <div id="contact">
                  <h2 className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                    Contact
                  </h2>
                  <ul className="mt-3 flex flex-col gap-2 text-sm">
                    <li>
                      <a
                        href={links.email}
                        className="inline-flex items-center gap-2 text-neutral-200 transition-colors hover:text-white"
                      >
                        <BsEnvelope aria-hidden="true" />
                        krishdevcontact@gmail.com
                      </a>
                    </li>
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
                      <a
                        href={links.x}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-neutral-200 transition-colors hover:text-white"
                      >
                        <BsTwitterX aria-hidden="true" />
                        Twitter
                      </a>
                    </li>
                  </ul>
                </div>

                <div id="resume" className="mt-auto border-t border-white/10 pt-4">
                  <h2 className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                    Resume
                  </h2>
                  <a
                    href={links.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-sm text-neutral-200 transition-colors hover:text-white"
                  >
                    <BsFileEarmarkPdf aria-hidden="true" />
                    View resume
                  </a>
                </div>
              </section>
            </aside>
          </div>

          <section
            id="skills"
            className="mt-4 rounded-2xl border border-white/10 bg-[#141414] p-4 md:p-5"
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
      </div>
    </div>
  );
}

export default Home;
