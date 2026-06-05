function StatCard({
  title,
  value,
  icon,
  color,
}) {
  const colors = {
    green: "border-green-500",
    amber: "border-amber-500",
    blue: "border-blue-500",
    red: "border-red-500",
  };

  return (
    <div
      className={`bg-white rounded-2xl border border-stone-200 border-t-4 ${colors[color]} p-5`}
    >

      <div className="text-3xl mb-4">
        {icon}
      </div>

      <p className="text-xs uppercase tracking-wider text-stone-400 font-semibold">
        {title}
      </p>

      <h2 className="text-3xl font-bold text-stone-800 mt-2">
        {value}
      </h2>

      <span className="inline-block mt-4 text-sm text-green-700 bg-green-100 px-3 py-1 rounded-full">
        +12.5%
      </span>

    </div>
  );
}

export default StatCard;