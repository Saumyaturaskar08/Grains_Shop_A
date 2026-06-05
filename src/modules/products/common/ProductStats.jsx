import {
  Package,
  AlertTriangle,
  Layers3,
  TrendingUp,
} from "lucide-react";

function ProductStats() {
  const stats = [
    {
      title: "Total Products",
      value: "248",
      icon: Package,
      bg: "bg-green-100",
      text: "text-green-700",
    },

    {
      title: "Low Stock",
      value: "12",
      icon: AlertTriangle,
      bg: "bg-red-100",
      text: "text-red-600",
    },

    {
      title: "Categories",
      value: "18",
      icon: Layers3,
      bg: "bg-blue-100",
      text: "text-blue-600",
    },

    {
      title: "Top Selling",
      value: "56",
      icon: TrendingUp,
      bg: "bg-amber-100",
      text: "text-amber-600",
    },
  ];

  return (
    <div
      className="
        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-4
        gap-5
      "
    >

      {stats.map((item) => {
        const Icon = item.icon;

        return (

          <div
            key={item.title}
            className="
              bg-white
              border
              border-stone-200
              rounded-3xl
              p-5
              hover:shadow-md
              transition
            "
          >

            {/* TOP */}
            <div className="flex items-center justify-between">

              <div
                className={`
                  w-14
                  h-14
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  ${item.bg}
                `}
              >

                <Icon
                  size={28}
                  className={item.text}
                />

              </div>

              <span
                className="
                  text-xs
                  font-medium
                  px-3
                  py-1
                  rounded-full
                  bg-green-50
                  text-green-700
                "
              >
                Updated
              </span>

            </div>

            {/* CONTENT */}
            <div className="mt-5">

              <p className="text-sm text-stone-500">
                {item.title}
              </p>

              <h2 className="text-3xl font-bold text-stone-800 mt-2">
                {item.value}
              </h2>

            </div>

          </div>
        );
      })}

    </div>
  );
}

export default ProductStats;