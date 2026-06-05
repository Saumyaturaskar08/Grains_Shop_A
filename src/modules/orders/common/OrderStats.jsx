import {
  ShoppingCart,
  Clock3,
  Truck,
  CheckCircle2,
  XCircle,
} from "lucide-react";

function OrderStats() {

  const stats = [
    {
      title: "Total Orders",
      value: "1,248",
      icon: ShoppingCart,
      color: "bg-green-100",
      iconColor:
        "text-green-700",
    },

    {
      title: "Pending",
      value: "38",
      icon: Clock3,
      color: "bg-yellow-100",
      iconColor:
        "text-yellow-600",
    },

    {
      title: "Processing",
      value: "24",
      icon: Truck,
      color: "bg-blue-100",
      iconColor:
        "text-blue-600",
    },

    {
      title: "Delivered",
      value: "1,162",
      icon: CheckCircle2,
      color: "bg-green-100",
      iconColor:
        "text-green-600",
    },

    {
      title: "Cancelled",
      value: "24",
      icon: XCircle,
      color: "bg-red-100",
      iconColor:
        "text-red-600",
    },
  ];

  return (
    <div
      className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-5
        gap-5
      "
    >

      {stats.map((stat) => {

        const Icon =
          stat.icon;

        return (
          <div
            key={stat.title}
            className="
              bg-white
              border
              border-stone-200
              rounded-3xl
              p-5
            "
          >

            <div
              className="
                flex
                items-center
                justify-between
              "
            >

              <div
                className={`
                  w-14
                  h-14
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  ${stat.color}
                `}
              >

                <Icon
                  size={28}
                  className={
                    stat.iconColor
                  }
                />

              </div>

            </div>

            <p
              className="
                text-sm
                text-stone-500
                mt-4
              "
            >
              {stat.title}
            </p>

            <h2
              className="
                text-3xl
                font-bold
                text-stone-800
                mt-1
              "
            >
              {stat.value}
            </h2>

          </div>
        );
      })}

    </div>
  );
}

export default OrderStats;