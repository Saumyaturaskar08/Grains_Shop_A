import {
  Package,
} from "lucide-react";

function OrderItemsCard({
  order,
}) {

  return (
    <div
      className="
        bg-white
        border
        border-stone-200
        rounded-3xl
        overflow-hidden
      "
    >

      {/* HEADER */}
      <div
        className="
          px-6
          py-5
          border-b
          border-stone-200
          flex
          items-center
          justify-between
        "
      >

        <div
          className="
            flex
            items-center
            gap-3
          "
        >

          <Package
            size={22}
            className="
              text-green-700
            "
          />

          <h2
            className="
              text-xl
              font-semibold
              text-stone-800
            "
          >
            Ordered Items
          </h2>

        </div>

        <span
          className="
            text-sm
            text-stone-500
          "
        >
          {order.items.length}
          {" "}Items
        </span>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">

        <table
          className="
            w-full
            min-w-[700px]
          "
        >

          <thead>

            <tr
              className="
                bg-stone-50
                border-b
                border-stone-200
              "
            >

              <th
                className="
                  text-left
                  p-5
                  text-sm
                  font-semibold
                "
              >
                Product
              </th>

              <th
                className="
                  text-left
                  p-5
                  text-sm
                  font-semibold
                "
              >
                Qty
              </th>

              <th
                className="
                  text-left
                  p-5
                  text-sm
                  font-semibold
                "
              >
                Rate
              </th>

              <th
                className="
                  text-left
                  p-5
                  text-sm
                  font-semibold
                "
              >
                Amount
              </th>

            </tr>

          </thead>

          <tbody>

            {order.items.map(
              (
                item,
                index
              ) => (

                <tr
                  key={index}
                  className="
                    border-b
                    border-stone-100
                  "
                >

                  <td className="p-5">

                    <div
                      className="
                        flex
                        items-center
                        gap-4
                      "
                    >

                      <div
                        className="
                          w-12
                          h-12
                          rounded-xl
                          bg-green-100
                          flex
                          items-center
                          justify-center
                          text-xl
                        "
                      >
                        🌾
                      </div>

                      <div>

                        <h4
                          className="
                            font-semibold
                            text-stone-800
                          "
                        >
                          {item.name}
                        </h4>

                        <p
                          className="
                            text-sm
                            text-stone-500
                          "
                        >
                          SKU:
                          {" "}
                          {item.sku}
                        </p>

                      </div>

                    </div>

                  </td>

                  <td className="p-5">
                    {item.qty}
                  </td>

                  <td className="p-5">
                    ₹
                    {item.rate}
                  </td>

                  <td
                    className="
                      p-5
                      font-semibold
                      text-green-700
                    "
                  >
                    ₹
                    {item.qty *
                      item.rate}
                  </td>

                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

      {/* FOOTER */}
      <div
        className="
          p-6
          bg-stone-50
          border-t
          border-stone-200
        "
      >

        <div className="space-y-3">

          <div
            className="
              flex
              justify-between
            "
          >

            <span>
              Subtotal
            </span>

            <span>
              ₹
              {order.amount}
            </span>

          </div>

          <div
            className="
              flex
              justify-between
            "
          >

            <span>
              Delivery
            </span>

            <span>
              ₹0
            </span>

          </div>

          <div
            className="
              flex
              justify-between
              pt-3
              border-t
              border-stone-200
              text-lg
              font-bold
            "
          >

            <span>
              Grand Total
            </span>

            <span
              className="
                text-green-700
              "
            >
              ₹
              {order.amount}
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default OrderItemsCard;