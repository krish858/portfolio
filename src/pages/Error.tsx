import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";

function Error() {
  const navigate = useNavigate();

  return (
    <div className="page-shell font-Raleway">
      <Navbar />
      <main className="mx-auto flex min-h-[70vh] w-[min(720px,92%)] flex-col items-center justify-center text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-violet-soft">
          404
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-white md:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-gray-400">
          That route doesn&apos;t exist on this portfolio.
        </p>
        <button
          type="button"
          className="btn-primary mt-8"
          onClick={() => navigate("/portfolio/")}
        >
          Back home
        </button>
      </main>
    </div>
  );
}

export default Error;
