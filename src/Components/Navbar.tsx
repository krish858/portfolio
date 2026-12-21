const sections = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0a0a0a]">
      <div className="mx-auto flex w-[min(720px,92%)] flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
        <a href="#intro" className="text-sm font-medium tracking-tight text-white">
          Krish
        </a>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-400">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="transition-colors hover:text-white"
            >
              {section.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
