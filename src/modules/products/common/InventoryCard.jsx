import {
  PackageCheck,
  AlertTriangle,
  Boxes,
} from "lucide-react";

function InventoryCard() {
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
      <div className="mb-6">

        <h2 className="text-2xl font-bold text-stone-800">
          Inventory Details
        </h2>

        <p className="text-stone-500 mt-2">
          Current stock overview
        </p>

      </div>

      {/* CARDS */}
      <div className="space-y-4">

        {/* TOTAL STOCK */}
        <div
          className="
            rounded-2xl
            border
            border-stone-200
            p-5
            flex
            items-center
            justify-between
          "
        >

          <div className="flex items-center gap-4">

            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-green-100
                flex
                items-center
                justify-center
              "
            >

              <Boxes
                size={26}
                className="text-green-700"
              />

            </div>

            <div>

              <h3 className="font-semibold text-stone-800">
                Total Stock
              </h3>

              <p className="text-sm text-stone-500 mt-1">
                Available inventory
              </p>

            </div>

          </div>

          <h2 className="text-3xl font-bold text-stone-800">
            142
          </h2>

        </div>

        {/* LOW STOCK */}
        <div
          className="
            rounded-2xl
            border
            border-stone-200
            p-5
            flex
            items-center
            justify-between
          "
        >

          <div className="flex items-center gap-4">

            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-amber-100
                flex
                items-center
                justify-center
              "
            >

              <AlertTriangle
                size={26}
                className="text-amber-600"
              />

            </div>

            <div>

              <h3 className="font-semibold text-stone-800">
                Low Stock Alert
              </h3>

              <p className="text-sm text-stone-500 mt-1">
                Refill required soon
              </p>

            </div>

          </div>

          <h2 className="text-3xl font-bold text-amber-600">
            12
          </h2>

        </div>

        {/* ACTIVE PRODUCTS */}
        <div
          className="
            rounded-2xl
            border
            border-stone-200
            p-5
            flex
            items-center
            justify-between
          "
        >

          <div className="flex items-center gap-4">

            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-blue-100
                flex
                items-center
                justify-center
              "
            >

              <PackageCheck
                size={26}
                className="text-blue-600"
              />

            </div>

            <div>

              <h3 className="font-semibold text-stone-800">
                Active Products
              </h3>

              <p className="text-sm text-stone-500 mt-1">
                Currently available
              </p>

            </div>

          </div>

          <h2 className="text-3xl font-bold text-blue-600">
            248
          </h2>

        </div>

      </div>

      {/* STOCK PROGRESS */}
      <div className="mt-8">

        <div className="flex items-center justify-between mb-3">

          <h3 className="font-semibold text-stone-700">
            Warehouse Capacity
          </h3>

          <span className="text-sm text-stone-500">
            78%
          </span>

        </div>

        <div
          className="
            w-full
            h-3
            rounded-full
            bg-stone-200
            overflow-hidden
          "
        >

          <div
            className="
              h-full
              w-[78%]
              bg-green-700
              rounded-full
            "
          ></div>

        </div>

      </div>

    </div>
  );
}

export default InventoryCard;