import {
  ShoppingBag,
  CreditCard,
  Package,
  Truck,
  CheckCircle2,
} from "lucide-react";

function OrderTimelineCard({
  order,
}) {

  const timeline = [
    {
      title:
        "Order Placed",
      description:
        "Customer created order",
      date:
        "12 May 2026, 09:15 AM",
      icon:
        ShoppingBag,
      completed: true,
    },

    {
      title:
        "Payment Received",
      description:
        "Payment successfully received",
      date:
        "12 May 2026, 09:17 AM",
      icon:
        CreditCard,
      completed: true,
    },

    {
      title:
        "Order Processing",
      description:
        "Warehouse preparing items",
      date:
        "12 May 2026, 10:10 AM",
      icon:
        Package,
      completed: true,
    },

    {
      title:
        "Shipped",
      description:
        "Order dispatched",
      date:
        "12 May 2026, 01:30 PM",
      icon:
        Truck,
      completed: true,
    },

    {
      title:
        "Delivered",
      description:
        "Customer received order",
      date:
        "13 May 2026, 11:05 AM",
      icon:
        CheckCircle2,
      completed: true,
    },
  ];

  return (
    <div
      className="
        bg-white
        border
        border-stone-200
        rounded-3xl
        p-6
      "
    >

      {/* HEADER */}
      <div
        className="
          mb-8
        "
      >

        <h2
          className="
            text-xl
            font-semibold
            text-stone-800
          "
        >
          Order Timeline
        </h2>

        <p
          className="
            text-sm
            text-stone-500
            mt-1
          "
        >
          Complete order journey
        </p>

      </div>

      {/* TIMELINE */}
      <div className="space-y-8">

        {timeline.map(
          (
            item,
            index
          ) => {

            const Icon =
              item.icon;

            return (
              <div
                key={index}
                className="
                  flex
                  gap-4
                "
              >

                {/* ICON */}
                <div
                  className="
                    flex
                    flex-col
                    items-center
                  "
                >

                  <div
                    className={`
                      w-12
                      h-12
                      rounded-full
                      flex
                      items-center
                      justify-center
                      ${
                        item.completed
                          ? "bg-green-100"
                          : "bg-stone-100"
                      }
                    `}
                  >

                    <Icon
                      size={20}
                      className={`
                        ${
                          item.completed
                            ? "text-green-700"
                            : "text-stone-400"
                        }
                      `}
                    />

                  </div>

                  {index !==
                    timeline.length -
                      1 && (
                    <div
                      className="
                        w-[2px]
                        flex-1
                        bg-stone-200
                        min-h-[50px]
                      "
                    />
                  )}

                </div>

                {/* CONTENT */}
                <div
                  className="
                    pb-2
                  "
                >

                  <h4
                    className="
                      font-semibold
                      text-stone-800
                    "
                  >
                    {item.title}
                  </h4>

                  <p
                    className="
                      text-sm
                      text-stone-500
                      mt-1
                    "
                  >
                    {
                      item.description
                    }
                  </p>

                  <p
                    className="
                      text-xs
                      text-stone-400
                      mt-2
                    "
                  >
                    {item.date}
                  </p>

                </div>

              </div>
            );
          }
        )}

      </div>

    </div>
  );
}

export default OrderTimelineCard;