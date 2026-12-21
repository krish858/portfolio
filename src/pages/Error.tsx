import { Link } from "react-router-dom";

function Error() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] px-6 text-center text-neutral-100">
      <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">404</p>
      <h1 className="mt-4 text-3xl font-medium tracking-tight text-white">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-neutral-400">
        That route doesn&apos;t exist on this portfolio.
      </p>
      <Link
        to="/portfolio/"
        className="mt-8 rounded-full bg-white px-4 py-2 text-sm font-medium text-black"
      >
        Back home
      </Link>
    </div>
  );
}

export default Error;
