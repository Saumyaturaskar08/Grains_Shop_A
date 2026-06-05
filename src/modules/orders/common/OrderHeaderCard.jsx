import {
  CalendarDays,
  MapPin,
  CreditCard,
  Phone,
} from "lucide-react";

function OrderHeaderCard({
  order,
}) {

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

      <div
        className="
          flex
          flex-col
          lg:flex-row
          lg:items-center
          lg:justify-between
          gap-6
        "
      >

        {/* LEFT */}
        <div>

          <div
            className="
              flex
              items-center
              gap-3
              flex-wrap
            "
          >

            <h2
              className="
                text-3xl
                font-bold
                text-stone-800
              "
            >
              {order.id}
            </h2>

            <span
              className="
                px-4
                py-1
                rounded-full
                bg-green-100
                text-green-700
                text-sm
                font-medium
              "
            >
              {order.status}
            </span>

          </div>

          <div
            className="
              mt-5
              grid
              grid-cols-1
              sm:grid-cols-2
              gap-4
            "
          >

            <div
              className="
                flex
                items-center
                gap-2
                text-stone-600
              "
            >

              <CalendarDays
                size={18}
              />

              <span>
                {order.date}
              </span>

            </div>

            <div
              className="
                flex
                items-center
                gap-2
                text-stone-600
              "
            >

              <Phone
                size={18}
              />

              <span>
                {order.phone}
              </span>

            </div>

            <div
              className="
                flex
                items-center
                gap-2
                text-stone-600
              "
            >

              <MapPin
                size={18}
              />

              <span>
                Pune,
                Maharashtra
              </span>

            </div>

            <div
              className="
                flex
                items-center
                gap-2
                text-stone-600
              "
            >

              <CreditCard
                size={18}
              />

              <span>
                {order.payment}
              </span>

            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div
          className="
            bg-[#F7FAF7]
            border
            border-green-100
            rounded-3xl
            p-5
            min-w-[250px]
          "
        >

          <p
            className="
              text-sm
              text-stone-500
            "
          >
            Total Amount
          </p>

          <h2
            className="
              text-4xl
              font-bold
              text-green-700
              mt-2
            "
          >
            ₹
            {order.amount}
          </h2>

          <p
            className="
              text-sm
              text-stone-500
              mt-2
            "
          >
            Order Value
          </p>

        </div>

      </div>

    </div>
  );
}

export default OrderHeaderCard;