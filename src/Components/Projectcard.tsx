import Default from "../Assets/default.png";

function Projectcard({
  img,
  title,
  description,
  link,
}: {
  img?: string;
  title: string;
  description: string;
  link: string;
}) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className="surface-card group flex w-full max-w-3xl items-center gap-4 p-3 no-underline md:p-4"
    >
      <div className="w-[38%] shrink-0 overflow-hidden rounded-2xl md:w-[28%]">
        <img
          src={img || Default}
          alt={title}
          className="h-20 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] md:h-28"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 pr-2">
        <h2 className="font-Raleway text-base font-semibold text-white md:text-lg">
          {title}
        </h2>
        <p className="text-sm text-gray-400 md:text-base">{description}</p>
        <span className="text-xs text-violet-link transition-colors group-hover:text-white">
          View on GitHub →
        </span>
      </div>
    </a>
  );
}

export default Projectcard;
