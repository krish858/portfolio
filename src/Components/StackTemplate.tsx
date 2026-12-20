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
      <h2 className="mb-3 text-sm font-medium text-white/90">
        {Title}
      </h2>
      <div className="flex flex-col gap-2.5">
        {Data.map((item) => (
          <div key={item.name} className="flex items-center gap-2.5">
            <img
              className="h-6 w-6 rounded-full object-cover"
              src={item.image}
              alt={item.name}
            />
            <span className="text-sm text-white/80">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StackTemplate;
