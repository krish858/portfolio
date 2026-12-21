const sections = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0a0a0a]">
      <div className="mx-auto flex w-[min(1080px,92%)] items-center justify-between gap-4 py-3">
        <a href="#intro" className="text-sm font-medium tracking-tight text-white">
          Krish
        </a>
        <nav className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-sm text-neutral-400">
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
