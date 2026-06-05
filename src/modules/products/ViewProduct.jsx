import PageHeader from "../../components/ui/pageheader/PageHeader";

import {
  Pencil,
  Trash2,
  Copy,
  ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

function ViewProduct() {

  const navigate =
    useNavigate();

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div
        className="
          flex
          flex-col
          xl:flex-row
          xl:items-start
          xl:justify-between
          gap-5
        "
      >

        {/* LEFT */}
        <div className="flex items-start gap-4">

          <button
            onClick={() =>
              navigate(-1)
            }
            className="
              w-12
              h-12
              rounded-2xl
              border
              border-stone-200
              bg-white
              flex
              items-center
              justify-center
              hover:bg-stone-50
              transition
            "
          >

            <ArrowLeft size={20} />

          </button>

          <div>

            <h1
              className="
                text-3xl
                font-bold
                text-stone-800
              "
            >
              Basmati Rice
              (Premium)
            </h1>

            <p
              className="
                text-stone-500
                mt-2
              "
            >
              SKU: GRN-001 • Added
              12 Jan 2026
            </p>

          </div>

        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">

          <button
            className="
              h-12
              px-5
              rounded-2xl
              border
              border-stone-200
              bg-white
              flex
              items-center
              gap-2
              text-sm
              font-medium
            "
          >

            <Trash2 size={18} />

            Delete

          </button>

          <button
            className="
              h-12
              px-5
              rounded-2xl
              border
              border-stone-200
              bg-white
              flex
              items-center
              gap-2
              text-sm
              font-medium
            "
          >

            <Copy size={18} />

            Duplicate

          </button>

          <button
            onClick={() =>
              navigate(
                "/products/edit/1"
              )
            }
            className="
              h-12
              px-5
              rounded-2xl
              bg-green-800
              text-white
              flex
              items-center
              gap-2
              text-sm
              font-medium
              hover:bg-green-900
              transition
            "
          >

            <Pencil size={18} />

            Edit Product

          </button>

        </div>

      </div>

      {/* CONTENT */}
      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-3
          gap-6
        "
      >

        {/* LEFT */}
        <div className="xl:col-span-2 space-y-6">

          {/* IMAGE */}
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
                h-[500px]
                rounded-3xl
                border
                border-stone-200
                bg-[#F8F8F4]
                flex
                items-center
                justify-center
              "
            >

              <img
                src="https://cdn-icons-png.flaticon.com/512/3348/3348065.png"
                alt="product"
                className="w-36"
              />

            </div>

            {/* THUMBNAILS */}
            <div className="flex gap-4 mt-5">

              <button
                className="
                  w-20
                  h-20
                  rounded-2xl
                  border-2
                  border-green-700
                  bg-[#F8F8F4]
                  flex
                  items-center
                  justify-center
                "
              >

                <img
                  src="https://cdn-icons-png.flaticon.com/512/3348/3348065.png"
                  alt=""
                  className="w-10"
                />

              </button>

              <button
                className="
                  w-20
                  h-20
                  rounded-2xl
                  border
                  border-stone-200
                  bg-[#F8F8F4]
                  flex
                  items-center
                  justify-center
                "
              >
                📦
              </button>

              <button
                className="
                  w-20
                  h-20
                  rounded-2xl
                  border
                  border-stone-200
                  bg-[#F8F8F4]
                  flex
                  items-center
                  justify-center
                "
              >
                🏷️
              </button>

            </div>

          </div>

          {/* DESCRIPTION */}
          <div
            className="
              bg-white
              border
              border-stone-200
              rounded-3xl
              p-6
            "
          >

            <h2
              className="
                text-lg
                font-semibold
                uppercase
                tracking-wide
                text-stone-700
                mb-5
              "
            >
              Description
            </h2>

            <p
              className="
                text-stone-600
                leading-8
              "
            >
              Premium long-grain
              Basmati rice sourced
              directly from Punjab
              farms. Aged 2 years
              for enhanced aroma.
              Grade-A quality,
              export standard.
              Suitable for biryani,
              pulao, and daily use.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">

              <span
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-stone-100
                  text-sm
                "
              >
                organic
              </span>

              <span
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-stone-100
                  text-sm
                "
              >
                premium
              </span>

              <span
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-stone-100
                  text-sm
                "
              >
                long-grain
              </span>

              <span
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-stone-100
                  text-sm
                "
              >
                aged-2yr
              </span>

            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="space-y-6">

          {/* PRICE CARD */}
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
                items-center
                justify-between
                mb-6
              "
            >

              <h2
                className="
                  text-5xl
                  font-bold
                  text-stone-800
                "
              >
                ₹1,850
              </h2>

              <span
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-green-100
                  text-green-700
                  text-sm
                  font-medium
                "
              >
                ● Active
              </span>

            </div>

            <div className="space-y-5">

              <div className="flex justify-between">
                <span>MRP</span>
                <span>₹2,100</span>
              </div>

              <div className="flex justify-between">
                <span>Cost Price</span>
                <span>₹1,400</span>
              </div>

              <div className="flex justify-between">
                <span>Margin</span>

                <span className="text-green-700">
                  32%
                </span>

              </div>

              <div className="flex justify-between">
                <span>GST</span>
                <span>5%</span>
              </div>

              <div className="flex justify-between">
                <span>Unit</span>
                <span>25kg Bag</span>
              </div>

              <div className="flex justify-between">
                <span>Category</span>

                <span
                  className="
                    px-3
                    py-1
                    rounded-full
                    bg-green-100
                    text-green-700
                    text-sm
                  "
                >
                  Rice
                </span>

              </div>

            </div>

          </div>

          {/* INVENTORY */}
          <div
            className="
              bg-white
              border
              border-stone-200
              rounded-3xl
              p-6
            "
          >

            <h2
              className="
                text-xl
                font-semibold
                text-stone-700
                mb-6
              "
            >
              Inventory
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between">
                <span>Current Stock</span>
                <span>142 kg</span>
              </div>

              <div className="flex justify-between">
                <span>Min Alert Level</span>
                <span>50 kg</span>
              </div>

              <div className="flex justify-between">

                <span>Stock Status</span>

                <span
                  className="
                    px-3
                    py-1
                    rounded-full
                    bg-green-100
                    text-green-700
                    text-sm
                  "
                >
                  ● Healthy
                </span>

              </div>

              {/* BAR */}
              <div className="pt-3">

                <div
                  className="
                    h-3
                    rounded-full
                    bg-stone-100
                    overflow-hidden
                  "
                >

                  <div
                    className="
                      h-full
                      w-[72%]
                      bg-green-700
                      rounded-full
                    "
                  />

                </div>

                <div
                  className="
                    flex
                    justify-between
                    text-sm
                    text-stone-500
                    mt-2
                  "
                >

                  <span>0</span>

                  <span>
                    142kg of 200kg
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* SUPPLIER */}
          <div
            className="
              bg-white
              border
              border-stone-200
              rounded-3xl
              p-6
            "
          >

            <h2
              className="
                text-xl
                font-semibold
                text-stone-700
                mb-6
              "
            >
              Supplier
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between">
                <span>Supplier</span>

                <span>
                  Punjab Agro Traders
                </span>

              </div>

              <div className="flex justify-between">
                <span>Origin</span>

                <span>
                  Punjab, India
                </span>

              </div>

              <div className="flex justify-between">
                <span>Last Restocked</span>

                <span>
                  04 May 2026
                </span>

              </div>

            </div>

          </div>

          {/* SALES */}
          <div
            className="
              bg-white
              border
              border-stone-200
              rounded-3xl
              p-6
            "
          >

            <h2
              className="
                text-xl
                font-semibold
                text-stone-700
                mb-6
              "
            >
              Sales Summary
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between">
                <span>Total Sold</span>
                <span>964 kg</span>
              </div>

              <div className="flex justify-between">
                <span>Revenue</span>
                <span>₹48,200</span>
              </div>

              <div className="flex justify-between">
                <span>Orders</span>
                <span>38 Orders</span>
              </div>

              <div className="flex justify-between">
                <span>Last Sold</span>
                <span>Today</span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ViewProduct;