import {
  Tag,
  Package,
  BadgeIndianRupee,
  Layers3,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

function ProductInfoCard() {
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
          Product Details
        </h2>

        <p className="text-stone-500 mt-2">
          Complete product information
        </p>

      </div>

      {/* PRODUCT CARD */}
      <div
        className="
          rounded-3xl
          border
          border-stone-200
          overflow-hidden
        "
      >

        {/* IMAGE */}
        <div
          className="
            h-[260px]
            overflow-hidden
          "
        >

          <img
            src="https://5.imimg.com/data5/ANDROID/Default/2022/6/VP/RJ/QU/24176663/product-jpeg-500x500.jpg"
            alt="product"
            className="
              w-full
              h-full
              object-cover
            "
          />

        </div>

        {/* CONTENT */}
        <div className="p-6">

          {/* TOP */}
          <div
            className="
              flex
              items-start
              justify-between
              gap-4
            "
          >

            <div>

              <h2 className="text-2xl font-bold text-stone-800">
                Premium Basmati Rice
              </h2>

              <p className="text-stone-500 mt-2">
                Long grain premium quality rice
              </p>

            </div>

            <span
              className="
                px-4
                py-2
                rounded-full
                bg-green-100
                text-green-700
                text-sm
                font-semibold
              "
            >
              Active
            </span>

          </div>

          {/* DETAILS */}
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-5
              mt-8
            "
          >

            {/* CATEGORY */}
            <div
              className="
                flex
                items-center
                gap-4
                p-4
                rounded-2xl
                bg-[#fafaf8]
                border
                border-stone-200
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
                "
              >

                <Tag
                  size={22}
                  className="text-green-700"
                />

              </div>

              <div>

                <p className="text-xs text-stone-500">
                  Category
                </p>

                <h4 className="font-semibold text-stone-800 mt-1">
                  Rice
                </h4>

              </div>

            </div>

            {/* STOCK */}
            <div
              className="
                flex
                items-center
                gap-4
                p-4
                rounded-2xl
                bg-[#fafaf8]
                border
                border-stone-200
              "
            >

              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-blue-100
                  flex
                  items-center
                  justify-center
                "
              >

                <Package
                  size={22}
                  className="text-blue-600"
                />

              </div>

              <div>

                <p className="text-xs text-stone-500">
                  Available Stock
                </p>

                <h4 className="font-semibold text-stone-800 mt-1">
                  142 Units
                </h4>

              </div>

            </div>

            {/* PRICE */}
            <div
              className="
                flex
                items-center
                gap-4
                p-4
                rounded-2xl
                bg-[#fafaf8]
                border
                border-stone-200
              "
            >

              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-amber-100
                  flex
                  items-center
                  justify-center
                "
              >

                <BadgeIndianRupee
                  size={22}
                  className="text-amber-600"
                />

              </div>

              <div>

                <p className="text-xs text-stone-500">
                  Product Price
                </p>

                <h4 className="font-semibold text-stone-800 mt-1">
                  ₹1850
                </h4>

              </div>

            </div>

            {/* UNIT */}
            <div
              className="
                flex
                items-center
                gap-4
                p-4
                rounded-2xl
                bg-[#fafaf8]
                border
                border-stone-200
              "
            >

              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-purple-100
                  flex
                  items-center
                  justify-center
                "
              >

                <Layers3
                  size={22}
                  className="text-purple-600"
                />

              </div>

              <div>

                <p className="text-xs text-stone-500">
                  Unit
                </p>

                <h4 className="font-semibold text-stone-800 mt-1">
                  25kg Bag
                </h4>

              </div>

            </div>

          </div>

          {/* EXTRA INFO */}
          <div
            className="
              mt-8
              grid
              grid-cols-1
              md:grid-cols-2
              gap-5
            "
          >

            {/* DATE */}
            <div
              className="
                flex
                items-center
                gap-3
                p-4
                rounded-2xl
                border
                border-stone-200
              "
            >

              <CalendarDays
                size={20}
                className="text-stone-500"
              />

              <div>

                <p className="text-xs text-stone-500">
                  Added On
                </p>

                <h4 className="font-medium text-stone-800 mt-1">
                  14 May 2026
                </h4>

              </div>

            </div>

            {/* STATUS */}
            <div
              className="
                flex
                items-center
                gap-3
                p-4
                rounded-2xl
                border
                border-stone-200
              "
            >

              <CheckCircle2
                size={20}
                className="text-green-700"
              />

              <div>

                <p className="text-xs text-stone-500">
                  Product Status
                </p>

                <h4 className="font-medium text-green-700 mt-1">
                  In Stock
                </h4>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductInfoCard;