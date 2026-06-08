import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

function OrdersTable({
  orders,
  onEdit,
}) {

  const navigate =
    useNavigate();

  const getStatusColor = (
    status
  ) => {

    switch (status) {

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Processing":
        return "bg-blue-100 text-blue-700";

      case "Shipped":
        return "bg-purple-100 text-purple-700";

      case "Delivered":
        return "bg-green-100 text-green-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-stone-100 text-stone-700";
    }
  };

  const getPaymentColor = (
    payment
  ) => {

    switch (payment) {

      case "Paid":
        return "bg-green-100 text-green-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "COD":
        return "bg-blue-100 text-blue-700";

      case "Refunded":
        return "bg-red-100 text-red-700";

      default:
        return "bg-stone-100 text-stone-700";
    }
  };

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

      <div className="overflow-x-auto">

        <table
          className="
            w-full
            min-w-[1200px]
          "
        >

          <thead>

            <tr
              className="
                border-b
                border-stone-200
                bg-stone-50
              "
            >

              <th className="text-left p-5 text-sm font-semibold">
                Order ID
              </th>

              <th className="text-left p-5 text-sm font-semibold">
                Customer
              </th>

              <th className="text-left p-5 text-sm font-semibold">
                Products
              </th>

              <th className="text-left p-5 text-sm font-semibold">
                Amount
              </th>

              <th className="text-left p-5 text-sm font-semibold">
                Status
              </th>

              <th className="text-left p-5 text-sm font-semibold">
                Payment
              </th>

              <th className="text-left p-5 text-sm font-semibold">
                Date
              </th>

              <th className="text-center p-5 text-sm font-semibold">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {orders.map(
              (order) => (

                <tr
                  key={order.id}
                  className="
                    border-b
                    border-stone-100
                    hover:bg-stone-50
                  "
                >

                  {/* ORDER ID */}
                  <td className="p-5">

                    <p
                      className="
                        font-semibold
                        text-stone-800
                      "
                    >
                      {order.id}
                    </p>

                  </td>

                  {/* CUSTOMER */}
                  <td className="p-5">

                    <h4
                      className="
                        font-medium
                        text-stone-800
                      "
                    >
                      {order.customer}
                    </h4>

                    <p
                      className="
                        text-sm
                        text-stone-500
                      "
                    >
                      {order.phone}
                    </p>

                  </td>

                  {/* ITEMS */}
                  <td className="p-5">

                    <div
                      className="
                        flex
                        flex-wrap
                        gap-2
                      "
                    >

                      {order.items.map(
                        (
                          item,
                          index
                        ) => (

                          <span
                            key={index}
                            className="
                              px-3
                              py-1
                              rounded-full
                              bg-stone-100
                              text-xs
                              text-stone-700
                            "
                          >
                            {item}
                          </span>
                        )
                      )}

                    </div>

                  </td>

                  {/* AMOUNT */}
                  <td className="p-5">

                    <p
                      className="
                        font-semibold
                        text-stone-800
                      "
                    >
                      ₹
                      {order.amount.toLocaleString()}
                    </p>

                  </td>

                  {/* STATUS */}
                  <td className="p-5">

                    <span
                      className={`
                        px-3
                        py-1
                        rounded-full
                        text-xs
                        font-medium
                        ${getStatusColor(
                          order.status
                        )}
                      `}
                    >
                      {order.status}
                    </span>

                  </td>

                  {/* PAYMENT */}
                  <td className="p-5">

                    <span
                      className={`
                        px-3
                        py-1
                        rounded-full
                        text-xs
                        font-medium
                        ${getPaymentColor(
                          order.payment
                        )}
                      `}
                    >
                      {order.payment}
                    </span>

                  </td>

                  {/* DATE */}
                  <td className="p-5 text-sm text-stone-600">
                    {order.date}
                  </td>

                  {/* ACTIONS */}
                  <td className="p-5">

                    <div
                      className="
                        flex
                        items-center
                        justify-center
                        gap-2
                      "
                    >

                      <button
                        onClick={() =>
  navigate(
    `/orders/view/${order.id}`
  )
}
                        className="
                          w-10
                          h-10
                          rounded-xl
                          border
                          border-stone-200
                          flex
                          items-center
                          justify-center
                          hover:bg-stone-50
                        "
                      >

                        <Eye
                          size={18}
                        />

                      </button>

                      <button
                        // onClick={() =>
                        //   navigate(
                        //     `/orders/edit/${order.id}`
                        //   )
                        // }
                        onClick={() =>
  onEdit(order)
}
                        className="
                          w-10
                          h-10
                          rounded-xl
                          border
                          border-stone-200
                          flex
                          items-center
                          justify-center
                          hover:bg-stone-50
                        "
                      >

                        <Pencil
                          size={18}
                        />

                      </button>

                      <button
                        className="
                          w-10
                          h-10
                          rounded-xl
                          border
                          border-red-200
                          text-red-600
                          flex
                          items-center
                          justify-center
                          hover:bg-red-50
                        "
                      >

                        <Trash2
                          size={18}
                        />

                      </button>

                    </div>

                  </td>

                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default OrdersTable;