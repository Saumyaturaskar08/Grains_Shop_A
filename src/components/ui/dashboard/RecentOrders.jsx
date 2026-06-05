const orders = [
  {
    id: "#ORD-1248",
    customer: "Ramesh Patel",
    items: "Basmati Rice, Dal",
    amount: "₹1,840",
    status: "Delivered",
  },

  {
    id: "#ORD-1247",
    customer: "Sunita Sharma",
    items: "Sunflower Oil × 3",
    amount: "₹645",
    status: "Processing",
  },

  {
    id: "#ORD-1246",
    customer: "Vikram Joshi",
    items: "Jeera, Chana Dal",
    amount: "₹520",
    status: "Pending",
  },

  {
    id: "#ORD-1245",
    customer: "Priya Mehta",
    items: "Premium Basmati 10kg",
    amount: "₹1,200",
    status: "Delivered",
  },

  {
    id: "#ORD-1244",
    customer: "Arjun Singh",
    items: "Mustard Oil, Moong",
    amount: "₹890",
    status: "Cancelled",
  },
];

function RecentOrders() {
  const getStatusStyle = (
    status
  ) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";

      case "Processing":
        return "bg-blue-100 text-blue-700";

      case "Pending":
        return "bg-amber-100 text-amber-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">

      {/* HEADER */}
      <div className="p-5 border-b border-stone-200 flex items-center justify-between">

        <div>

          <h2 className="text-xl font-bold text-stone-800">
            Recent Orders
          </h2>

          <p className="text-sm text-stone-500 mt-1">
            Last 5 transactions
          </p>

        </div>

        <button className="px-4 py-2 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm font-medium">
          View All
        </button>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-green-50">

            <tr>

              <th className="text-left text-xs uppercase tracking-wider text-stone-400 px-5 py-4">
                Order ID
              </th>

              <th className="text-left text-xs uppercase tracking-wider text-stone-400 px-5 py-4">
                Customer
              </th>

              <th className="text-left text-xs uppercase tracking-wider text-stone-400 px-5 py-4">
                Items
              </th>

              <th className="text-left text-xs uppercase tracking-wider text-stone-400 px-5 py-4">
                Amount
              </th>

              <th className="text-left text-xs uppercase tracking-wider text-stone-400 px-5 py-4">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-stone-100 hover:bg-stone-50 transition"
              >

                <td className="px-5 py-4 text-sm text-stone-600">
                  {order.id}
                </td>

                <td className="px-5 py-4 text-sm font-medium text-stone-800">
                  {order.customer}
                </td>

                <td className="px-5 py-4 text-sm text-stone-500">
                  {order.items}
                </td>

                <td className="px-5 py-4 text-sm font-semibold text-stone-800">
                  {order.amount}
                </td>

                <td className="px-5 py-4">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                      order.status
                    )}`}
                  >
                    ● {order.status}
                  </span>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default RecentOrders;