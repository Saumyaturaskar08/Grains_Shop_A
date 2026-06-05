import PageHeader from "../../components/ui/pageheader/PageHeader";

import {
  Upload,
  Save,
  PackagePlus,
} from "lucide-react";

function AddProduct() {

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div
        className="
          flex
          flex-col
          xl:flex-row
          xl:items-center
          xl:justify-between
          gap-4
        "
      >

        <PageHeader
          title="Add New Product"
          subtitle="Fill in the details to list a new product"
          className="mb-0"
        />

        <div className="flex items-center gap-3">

          <button
            className="
              h-12
              px-5
              rounded-2xl
              border
              border-stone-200
              bg-white
              text-sm
              font-medium
              hover:bg-stone-50
              transition
            "
          >

            <Save
              size={18}
              className="inline mr-2"
            />

            Save as Draft

          </button>

          <button
            className="
              h-12
              px-5
              rounded-2xl
              bg-green-800
              text-white
              text-sm
              font-medium
              hover:bg-green-900
              transition
            "
          >

            <PackagePlus
              size={18}
              className="inline mr-2"
            />

            Publish Product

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

          {/* BASIC INFO */}
          <div
            className="
              bg-white
              rounded-3xl
              border
              border-stone-200
              p-6
            "
          >

            <h2
              className="
                text-xl
                font-semibold
                text-stone-800
                mb-6
              "
            >
              Basic Information
            </h2>

            <div className="space-y-5">

              {/* PRODUCT NAME */}
              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    text-stone-700
                    block
                    mb-2
                  "
                >
                  Product Name *
                </label>

                <input
                  type="text"
                  placeholder="e.g. Basmati Rice Premium Grade A"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                />

              </div>

              {/* CATEGORY */}
              <div
                className="
                  grid
                  grid-cols-1
                  md:grid-cols-2
                  gap-5
                "
              >

                <div>

                  <label
                    className="
                      text-sm
                      font-medium
                      block
                      mb-2
                    "
                  >
                    Category *
                  </label>

                  <select
                    className="
                      w-full
                      h-14
                      rounded-2xl
                      border
                      border-stone-200
                      px-4
                      outline-none
                    "
                  >

                    <option>
                      Select category
                    </option>

                    <option>
                      Rice
                    </option>

                    <option>
                      Pulses
                    </option>

                    <option>
                      Oils
                    </option>

                    <option>
                      Spices
                    </option>

                    <option>
                      Flour
                    </option>

                  </select>

                </div>

                <div>

                  <label
                    className="
                      text-sm
                      font-medium
                      block
                      mb-2
                    "
                  >
                    Sub-category
                  </label>

                  <select
                    className="
                      w-full
                      h-14
                      rounded-2xl
                      border
                      border-stone-200
                      px-4
                      outline-none
                    "
                  >

                    <option>
                      Select sub-category
                    </option>

                  </select>

                </div>

              </div>

              {/* DESCRIPTION */}
              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  Description
                </label>

                <textarea
                  rows="5"
                  placeholder="Describe the product — origin, quality grade, usage..."
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-stone-200
                    p-4
                    resize-none
                    outline-none
                  "
                />

              </div>

              {/* TAGS */}
              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  Tags
                </label>

                <input
                  type="text"
                  placeholder="e.g. organic, premium, export-grade"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                />

                <div className="flex flex-wrap gap-2 mt-3">

                  <span
                    className="
                      px-4
                      py-1.5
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
                      py-1.5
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
                      py-1.5
                      rounded-full
                      bg-stone-100
                      text-sm
                    "
                  >
                    long-grain
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* PRICING */}
          <div
            className="
              bg-white
              rounded-3xl
              border
              border-stone-200
              p-6
            "
          >

            <h2
              className="
                text-xl
                font-semibold
                text-stone-800
                mb-6
              "
            >
              Pricing & Unit
            </h2>

            <div
              className="
                grid
                grid-cols-1
                md:grid-cols-3
                gap-5
              "
            >

              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  Selling Price (₹) *
                </label>

                <input
                  type="number"
                  placeholder="0.00"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                />

              </div>

              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  MRP (₹)
                </label>

                <input
                  type="number"
                  placeholder="0.00"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                />

              </div>

              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  Cost Price (₹)
                </label>

                <input
                  type="number"
                  placeholder="0.00"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                />

              </div>

              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  Unit *
                </label>

                <select
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                >

                  <option>
                    kg
                  </option>

                  <option>
                    gram
                  </option>

                  <option>
                    litre
                  </option>

                  <option>
                    packet
                  </option>

                </select>

              </div>

              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  Pack Size
                </label>

                <input
                  type="text"
                  placeholder="e.g. 25"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                />

              </div>

              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  GST %
                </label>

                <select
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                >

                  <option>
                    0%
                  </option>

                  <option>
                    5%
                  </option>

                  <option>
                    12%
                  </option>

                  <option>
                    18%
                  </option>

                </select>

              </div>

            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="space-y-6">

          {/* PRODUCT IMAGE */}
          <div
            className="
              bg-white
              rounded-3xl
              border
              border-stone-200
              p-6
            "
          >

            <h2
              className="
                text-xl
                font-semibold
                text-stone-800
                mb-6
              "
            >
              Product Images
            </h2>

            <div
              className="
                border-2
                border-dashed
                border-stone-300
                rounded-3xl
                p-10
                text-center
              "
            >

              <div
                className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-green-100
                  flex
                  items-center
                  justify-center
                  mx-auto
                  mb-4
                "
              >

                <Upload
                  size={28}
                  className="text-green-700"
                />

              </div>

              <h3
                className="
                  font-semibold
                  text-stone-700
                "
              >
                Drag & Drop Images Here
              </h3>

              <p
                className="
                  text-sm
                  text-stone-500
                  mt-2
                "
              >
                PNG, JPG up to 5MB
              </p>

              <button
                className="
                  mt-5
                  h-11
                  px-5
                  rounded-2xl
                  border
                  border-stone-200
                  text-sm
                  font-medium
                "
              >
                Browse Files
              </button>

            </div>

          </div>

          {/* INVENTORY */}
          <div
            className="
              bg-white
              rounded-3xl
              border
              border-stone-200
              p-6
            "
          >

            <h2
              className="
                text-xl
                font-semibold
                text-stone-800
                mb-6
              "
            >
              Inventory
            </h2>

            <div className="space-y-5">

              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  SKU / Product Code
                </label>

                <input
                  type="text"
                  placeholder="Auto-generated or manual"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                />

              </div>

              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  Current Stock *
                </label>

                <input
                  type="number"
                  placeholder="0"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                />

              </div>

              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  Minimum Stock Alert
                </label>

                <input
                  type="number"
                  placeholder="e.g. 50"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                />

              </div>

              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  Status
                </label>

                <select
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                >

                  <option>
                    Active
                  </option>

                  <option>
                    Low Stock
                  </option>

                  <option>
                    Out Of Stock
                  </option>

                </select>

              </div>

            </div>

          </div>

          {/* SUPPLIER */}
          <div
            className="
              bg-white
              rounded-3xl
              border
              border-stone-200
              p-6
            "
          >

            <h2
              className="
                text-xl
                font-semibold
                text-stone-800
                mb-6
              "
            >
              Supplier Info
            </h2>

            <div className="space-y-5">

              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  Supplier Name
                </label>

                <input
                  type="text"
                  placeholder="e.g. Punjab Agro Traders"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                />

              </div>

              <div>

                <label
                  className="
                    text-sm
                    font-medium
                    block
                    mb-2
                  "
                >
                  Origin / State
                </label>

                <input
                  type="text"
                  placeholder="e.g. Punjab, Haryana"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-stone-200
                    px-4
                    outline-none
                  "
                />

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddProduct;