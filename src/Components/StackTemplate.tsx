interface type {
  Title: string;
  Data: Array<data>;
}
export interface data {
  image: string;
  name: string;
}

function StackTemplate({ Title, Data }: type) {
  return (
    <div className="stack-card">
      <h2 className="mb-3 text-lg font-semibold text-white md:text-xl">
        {Title}
      </h2>
      <div className="flex flex-col gap-2.5">
        {Data.map((item) => (
          <div key={item.name} className="flex items-center gap-3">
            <img
              className="h-8 w-8 rounded-full object-cover"
              src={item.image}
              alt={item.name}
            />
            <span className="text-sm text-white/90 md:text-base">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StackTemplate;
