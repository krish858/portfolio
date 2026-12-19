import { BsGithub, BsLinkedin } from "react-icons/bs";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto mt-10 mb-8 flex w-[min(1100px,92%)] items-center justify-between gap-4 rounded-[2rem] border border-white/10 bg-ink-surface/80 px-6 py-4 backdrop-blur-md md:px-8">
      <div>
        <p className="font-Raleway text-base text-white/90 md:text-lg">
          Follow me
        </p>
        <p className="mt-1 text-xs text-white/40">krish858 © {year}</p>
      </div>
      <div className="flex items-center gap-3 text-violet-link">
        <a
          href="https://github.com/krish858"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="rounded-full p-2 transition-colors hover:bg-white/10 hover:text-white"
        >
          <BsGithub className="h-5 w-5" />
        </a>
        <a
          href="https://www.linkedin.com/in/krishpandey858/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="rounded-full p-2 transition-colors hover:bg-white/10 hover:text-white"
        >
          <BsLinkedin className="h-5 w-5" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
