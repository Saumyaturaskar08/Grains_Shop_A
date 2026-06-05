import {
  CreditCard,
  Wallet,
  BadgeCheck,
  Receipt,
  CalendarDays,
} from "lucide-react";

function PaymentInfoCard({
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

      {/* HEADER */}
      <div
        className="
          flex
          items-center
          gap-3
          mb-6
        "
      >

        <div
          className="
            w-12
            h-12
            rounded-2xl
            bg-green-100
            flex
            items-center
            justify-center
          "
        >

          <CreditCard
            size={22}
            className="
              text-green-700
            "
          />

        </div>

        <div>

          <h2
            className="
              text-xl
              font-semibold
              text-stone-800
            "
          >
            Payment Info
          </h2>

          <p
            className="
              text-sm
              text-stone-500
            "
          >
            Transaction details
          </p>

        </div>

      </div>

      <div className="space-y-5">

        {/* PAYMENT METHOD */}
        <div>

          <p
            className="
              text-xs
              uppercase
              text-stone-400
              mb-1
            "
          >
            Payment Method
          </p>

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <Wallet
              size={18}
              className="
                text-stone-500
              "
            />

            <span>
              {order.payment}
            </span>

          </div>

        </div>

        {/* PAYMENT STATUS */}
        <div>

          <p
            className="
              text-xs
              uppercase
              text-stone-400
              mb-1
            "
          >
            Payment Status
          </p>

          <span
            className="
              inline-flex
              items-center
              gap-2
              px-4
              py-2
              rounded-full
              bg-green-100
              text-green-700
              text-sm
              font-medium
            "
          >

            <BadgeCheck
              size={16}
            />

            Paid

          </span>

        </div>

        {/* TRANSACTION ID */}
        <div>

          <p
            className="
              text-xs
              uppercase
              text-stone-400
              mb-1
            "
          >
            Transaction ID
          </p>

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <Receipt
              size={18}
              className="
                text-stone-500
              "
            />

            <span>
              TXN45879214
            </span>

          </div>

        </div>

        {/* PAYMENT DATE */}
        <div>

          <p
            className="
              text-xs
              uppercase
              text-stone-400
              mb-1
            "
          >
            Payment Date
          </p>

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <CalendarDays
              size={18}
              className="
                text-stone-500
              "
            />

            <span>
              12 May 2026
            </span>

          </div>

        </div>

        {/* TOTAL */}
        <div
          className="
            pt-5
            border-t
            border-stone-200
          "
        >

          <div
            className="
              flex
              justify-between
              mb-3
            "
          >

            <span
              className="
                text-stone-500
              "
            >
              Order Total
            </span>

            <span
              className="
                font-medium
              "
            >
              ₹{order.amount}
            </span>

          </div>

          <div
            className="
              flex
              justify-between
              text-lg
              font-bold
              text-green-700
            "
          >

            <span>
              Amount Paid
            </span>

            <span>
              ₹{order.amount}
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default PaymentInfoCard;