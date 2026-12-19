interface card {
  image: string;
  Title: string;
  tone?: string;
}

const tones: Record<string, string> = {
  JavaScript: "#c3c99e",
  TypeScript: "#7d9ca5",
  "React-js": "#8aa4b0",
  "Next-js": "#c2c2c2",
  Native: "#c0e6d7",
};

function Card({ image, Title, tone }: card) {
  const background = tone || tones[Title] || "#2a2433";
  const darkText = ["#c3c99e", "#c2c2c2", "#c0e6d7", "#8aa4b0", "#7d9ca5"].includes(
    background
  );

  return (
    <div className="flex shrink-0 p-2 md:p-3">
      <div className="xp-card" style={{ background }}>
        <img
          src={image}
          alt={Title}
          className={`h-12 w-12 object-contain ${
            Title === "Next-js" ? "rounded-full bg-[#c2c2c2]" : "rounded-xl"
          }`}
        />
        <h1
          className={`text-2xl font-semibold tracking-tight ${
            darkText ? "text-ink" : "text-white"
          }`}
        >
          {Title}
        </h1>
      </div>
    </div>
  );
}

export default Card;
