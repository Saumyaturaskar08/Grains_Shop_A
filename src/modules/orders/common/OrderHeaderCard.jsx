import {
  CalendarDays,
  MapPin,
  CreditCard,
} from "lucide-react";

function OrderHeaderCard() {
  return (
    <div
      className="
        bg-white
        border
        border-stone-200
        rounded-3xl
        p-6
        flex
        flex-col
        lg:flex-row
        lg:items-center
        lg:justify-between
        gap-6
      "
    >

      <div>

        <h2
          className="
            text-4xl
            font-bold
            text-stone-800
          "
        >
          #ORD-1248
        </h2>

        <div
          className="
            flex
            flex-wrap
            gap-6
            mt-4
            text-stone-500
            text-sm
          "
        >

          <span className="flex items-center gap-2">
            <CalendarDays size={16} />
            12 May 2026
          </span>

          <span className="flex items-center gap-2">
            <MapPin size={16} />
            Pune
          </span>

          <span className="flex items-center gap-2">
            <CreditCard size={16} />
            Cash On Delivery
          </span>

        </div>

      </div>

      <span
        className="
          px-5
          py-2
          rounded-full
          bg-green-100
          text-green-700
          font-medium
        "
      >
        Delivered
      </span>

    </div>
  );
}

export default OrderHeaderCard;