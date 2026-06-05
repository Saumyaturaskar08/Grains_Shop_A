import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

function ProductTable({
  products,
}) {

  const navigate =
    useNavigate();

  const getStatusStyle = (
    status
  ) => {

    switch (status) {

      case "Active":
        return "bg-green-100 text-green-700";

      case "Low Stock":
        return "bg-amber-100 text-amber-700";

      case "Out Of Stock":
        return "bg-red-100 text-red-700";

      default:
        return "";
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

      {/* HEADER */}
      <div
        className="
          p-5
          border-b
          border-stone-200
          flex
          items-center
          justify-between
        "
      >

        <div>

          <h2 className="text-xl font-bold text-stone-800">
            Products List
          </h2>

          <p className="text-sm text-stone-500 mt-1">
            Manage all products
          </p>

        </div>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">

        <table className="w-full min-w-[950px]">

          {/* TABLE HEAD */}
          <thead className="bg-[#f8faf8]">

            <tr>

              <th
                className="
                  text-left
                  text-xs
                  uppercase
                  tracking-wider
                  text-stone-400
                  px-5
                  py-4
                "
              >
                Product
              </th>

              <th
                className="
                  text-left
                  text-xs
                  uppercase
                  tracking-wider
                  text-stone-400
                  px-5
                  py-4
                "
              >
                Category
              </th>

              <th
                className="
                  text-left
                  text-xs
                  uppercase
                  tracking-wider
                  text-stone-400
                  px-5
                  py-4
                "
              >
                Price
              </th>

              <th
                className="
                  text-left
                  text-xs
                  uppercase
                  tracking-wider
                  text-stone-400
                  px-5
                  py-4
                "
              >
                Stock
              </th>

              <th
                className="
                  text-left
                  text-xs
                  uppercase
                  tracking-wider
                  text-stone-400
                  px-5
                  py-4
                "
              >
                Unit
              </th>

              <th
                className="
                  text-left
                  text-xs
                  uppercase
                  tracking-wider
                  text-stone-400
                  px-5
                  py-4
                "
              >
                Status
              </th>

              <th
                className="
                  text-center
                  text-xs
                  uppercase
                  tracking-wider
                  text-stone-400
                  px-5
                  py-4
                "
              >
                Actions
              </th>

            </tr>

          </thead>

          {/* TABLE BODY */}
          <tbody>

            {products.length > 0 ? (

              products.map(
                (product) => (

                  <tr
                    key={product.id}
                    className="
                      border-b
                      border-stone-100
                      hover:bg-stone-50
                      transition
                    "
                  >

                    {/* PRODUCT */}
                    <td className="px-5 py-4">

                      <div className="flex items-center gap-4">

                        <img
                          src={
                            product.image
                          }
                          alt={
                            product.name
                          }
                          className="
                            w-14
                            h-14
                            rounded-2xl
                            object-cover
                            border
                            border-stone-200
                          "
                        />

                        <div>

                          <h3 className="font-semibold text-stone-800">
                            {
                              product.name
                            }
                          </h3>

                          <p className="text-sm text-stone-500 mt-1">
                            SKU :
                            {" "}
                            PRD-
                            {
                              product.id
                            }
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* CATEGORY */}
                    <td className="px-5 py-4 text-sm text-stone-600">
                      {
                        product.category
                      }
                    </td>

                    {/* PRICE */}
                    <td className="px-5 py-4 font-semibold text-stone-800">
                      ₹
                      {
                        product.price
                      }
                    </td>

                    {/* STOCK */}
                    <td className="px-5 py-4 text-sm text-stone-700">
                      {
                        product.stock
                      }
                    </td>

                    {/* UNIT */}
                    <td className="px-5 py-4 text-sm text-stone-600">
                      {
                        product.unit
                      }
                    </td>

                    {/* STATUS */}
                    <td className="px-5 py-4">

                      <span
                        className={`
                          px-3
                          py-1.5
                          rounded-full
                          text-xs
                          font-semibold
                          ${getStatusStyle(
                            product.status
                          )}
                        `}
                      >
                        {
                          product.status
                        }
                      </span>

                    </td>

                    {/* ACTIONS */}
                    <td className="px-5 py-4">

                      <div className="flex items-center justify-center gap-2">

                        {/* VIEW */}
                        <button
                          onClick={() =>
                            navigate(
                              `/products/view/${product.id}`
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
                            hover:bg-stone-100
                            transition
                          "
                        >

                          <Eye
                            size={18}
                            className="text-stone-600"
                          />

                        </button>

                        {/* EDIT */}
                        <button
                          onClick={() =>
                            navigate(
                              `/products/edit/${product.id}`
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
                            hover:bg-stone-100
                            transition
                          "
                        >

                          <Pencil
                            size={18}
                            className="text-blue-600"
                          />

                        </button>

                        {/* DELETE */}
                        <button
                          className="
                            w-10
                            h-10
                            rounded-xl
                            border
                            border-stone-200
                            flex
                            items-center
                            justify-center
                            hover:bg-red-50
                            transition
                          "
                        >

                          <Trash2
                            size={18}
                            className="text-red-600"
                          />

                        </button>

                      </div>

                    </td>

                  </tr>
                )
              )

            ) : (

              <tr>

                <td
                  colSpan="7"
                  className="
                    text-center
                    py-16
                  "
                >

                  <h3 className="text-lg font-semibold text-stone-700">
                    No Products Found
                  </h3>

                  <p className="text-sm text-stone-500 mt-2">
                    Try changing filters
                  </p>

                </td>

              </tr>
            )}

          </tbody>

        </table>

      </div>

      {/* FOOTER */}
      <div
        className="
          p-5
          border-t
          border-stone-200
          flex
          items-center
          justify-between
          flex-col
          md:flex-row
          gap-4
        "
      >

        <p className="text-sm text-stone-500">
          Showing
          {" "}
          {products.length}
          {" "}
          products
        </p>

        {/* PAGINATION */}
        <div className="flex items-center gap-2">

          <button
            className="
              w-10
              h-10
              rounded-xl
              border
              border-stone-200
              text-sm
              hover:bg-stone-50
            "
          >
            1
          </button>

          <button
            className="
              w-10
              h-10
              rounded-xl
              bg-green-800
              text-white
              text-sm
            "
          >
            2
          </button>

          <button
            className="
              w-10
              h-10
              rounded-xl
              border
              border-stone-200
              text-sm
              hover:bg-stone-50
            "
          >
            3
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductTable;