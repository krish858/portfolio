import { BsGithub, BsLinkedin } from "react-icons/bs";
import { useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome =
    location.pathname === "/portfolio" || location.pathname === "/portfolio/";

  const linkClass = (active: boolean) =>
    `nav-link ${active ? "is-active" : ""}`;

  return (
    <header className="sticky top-0 z-40 flex w-full justify-center px-4 pt-5 md:pt-8">
      <nav className="nav-pill fade-up max-w-full flex-wrap justify-center" aria-label="Primary">
        {!isHome && (
          <button
            type="button"
            className="nav-link mr-1 !normal-case"
            onClick={() => navigate("/portfolio/")}
          >
            &lt; back
          </button>
        )}
        <button
          type="button"
          className={linkClass(isHome)}
          onClick={() => navigate("/portfolio/")}
        >
          Krish
        </button>
        <button
          type="button"
          className={linkClass(location.pathname.includes("/experience"))}
          onClick={() => navigate("/portfolio/experience")}
        >
          experience
        </button>
        <button
          type="button"
          className={linkClass(location.pathname.includes("/projects"))}
          onClick={() => navigate("/portfolio/projects")}
        >
          projects
        </button>
        <div className="ml-1 flex items-center gap-2 border-l border-white/10 pl-3 text-violet-link">
          <a
            href="https://github.com/krish858"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full p-1.5 transition-colors duration-300 hover:bg-white/10 hover:text-white"
          >
            <BsGithub className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/krishpandey858/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full p-1.5 transition-colors duration-300 hover:bg-white/10 hover:text-white"
          >
            <BsLinkedin className="h-4 w-4" />
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
