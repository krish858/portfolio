import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import toast from "react-hot-toast";

function Experience() {
  function unavailable() {
    toast.dismiss();
    toast.error("Resource currently unavailable");
  }

  return (
    <div className="page-shell font-Raleway">
      <Navbar />
      <main className="mx-auto flex w-[min(980px,92%)] flex-col items-center px-2 pb-16 pt-12 md:pt-16">
        <p className="fade-up max-w-2xl text-center text-base leading-relaxed text-gray-400 md:text-xl">
          &lt; Get to know me better and explore my journey as a{" "}
          <span className="font-semibold text-white">
            Fullstack Software engineer
          </span>{" "}
          /&gt;
        </p>

        <button
          type="button"
          className="btn-primary fade-up fade-up-delay-1 mt-8"
          onClick={unavailable}
        >
          Download CV
        </button>

        <div className="fade-up fade-up-delay-2 mt-16 w-full">
          <div className="surface-card px-6 py-10 text-center md:rounded-[3rem] md:px-12 md:py-16">
            <p className="text-sm uppercase tracking-[0.2em] text-violet-soft">
              Experience
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-white md:text-3xl">
              More details coming soon
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-gray-400 md:text-base">
              Roles, timelines, and highlights will land here next. For now,
              check projects or reach out on LinkedIn / GitHub.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Experience;
