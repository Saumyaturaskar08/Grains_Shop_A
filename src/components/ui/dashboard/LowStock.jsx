const stocks = [
  {
    name: "Sona Masoori Rice",
    qty: "8 kg left",
    min: "Min: 50 kg",
    progress: "16%",
    emoji: "🌾",
    color: "bg-red-500",
  },

  {
    name: "Masoor Dal",
    qty: "12 kg left",
    min: "Min: 40 kg",
    progress: "30%",
    emoji: "🫘",
    color: "bg-amber-500",
  },

  {
    name: "Groundnut Oil",
    qty: "6 L left",
    min: "Min: 30 L",
    progress: "20%",
    emoji: "🌻",
    color: "bg-red-500",
  },

  {
    name: "Methi Seeds",
    qty: "22 kg left",
    min: "Min: 30 kg",
    progress: "73%",
    emoji: "🌿",
    color: "bg-amber-500",
  },

  {
    name: "Urad Dal",
    qty: "5 kg left",
    min: "Min: 25 kg",
    progress: "20%",
    emoji: "🧄",
    color: "bg-red-500",
  },
];

function LowStock() {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">

      {/* HEADER */}
      <div className="p-5 border-b border-stone-200 flex items-center justify-between">

        <div>

          <h2 className="text-xl font-bold text-stone-800">
            Low Stock Alerts
          </h2>

          <p className="text-sm text-stone-500 mt-1">
            Items needing reorder
          </p>

        </div>

        <button className="px-4 py-2 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm font-medium">
          Manage
        </button>

      </div>

      {/* STOCK LIST */}
      <div className="divide-y divide-stone-100">

        {stocks.map((item) => (
          <div
            key={item.name}
            className="p-5 flex items-center gap-4 hover:bg-stone-50 transition"
          >

            {/* EMOJI */}
            <div className="text-2xl">
              {item.emoji}
            </div>

            {/* CONTENT */}
            <div className="flex-1">

              <div className="flex items-center justify-between">

                <div>

                  <h3 className="text-sm font-semibold text-stone-800">
                    {item.name}
                  </h3>

                  <p className="text-xs text-stone-500 mt-1">
                    {item.qty} ·{" "}
                    {item.min}
                  </p>

                </div>

                <button className="px-3 py-1.5 rounded-lg bg-green-50 border border-green-200 text-green-700 text-xs font-semibold">
                  Reorder
                </button>

              </div>

              {/* PROGRESS */}
              <div className="w-full h-2 rounded-full bg-stone-200 mt-4 overflow-hidden">

                <div
                  style={{
                    width:
                      item.progress,
                  }}
                  className={`h-full rounded-full ${item.color}`}
                ></div>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default LowStock;