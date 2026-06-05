import { Upload } from "lucide-react";

function ProductForm() {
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
      <div className="mb-8">

        <h2 className="text-2xl font-bold text-stone-800">
          Product Information
        </h2>

        <p className="text-stone-500 mt-2">
          Add complete product details
        </p>

      </div>

      {/* FORM */}
      <form className="space-y-8">

        {/* BASIC INFO */}
        <div>

          <h3 className="text-lg font-semibold text-stone-800 mb-5">
            Basic Information
          </h3>

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-5
            "
          >

            {/* PRODUCT NAME */}
            <div>

              <label
                className="
                  block
                  text-sm
                  font-medium
                  text-stone-700
                  mb-2
                "
              >
                Product Name
              </label>

              <input
                type="text"
                placeholder="Enter product name"
                className="
                  w-full
                  h-12
                  px-4
                  rounded-2xl
                  border
                  border-stone-200
                  outline-none
                  focus:border-green-700
                "
              />

            </div>

            {/* CATEGORY */}
            <div>

              <label
                className="
                  block
                  text-sm
                  font-medium
                  text-stone-700
                  mb-2
                "
              >
                Category
              </label>

              <select
                className="
                  w-full
                  h-12
                  px-4
                  rounded-2xl
                  border
                  border-stone-200
                  outline-none
                  focus:border-green-700
                "
              >

                <option>
                  Select Category
                </option>

                <option>
                  Rice
                </option>

                <option>
                  Pulses
                </option>

                <option>
                  Oil
                </option>

                <option>
                  Spices
                </option>

              </select>

            </div>

            {/* PRICE */}
            <div>

              <label
                className="
                  block
                  text-sm
                  font-medium
                  text-stone-700
                  mb-2
                "
              >
                Price
              </label>

              <input
                type="number"
                placeholder="Enter price"
                className="
                  w-full
                  h-12
                  px-4
                  rounded-2xl
                  border
                  border-stone-200
                  outline-none
                  focus:border-green-700
                "
              />

            </div>

            {/* STOCK */}
            <div>

              <label
                className="
                  block
                  text-sm
                  font-medium
                  text-stone-700
                  mb-2
                "
              >
                Stock Quantity
              </label>

              <input
                type="number"
                placeholder="Enter stock quantity"
                className="
                  w-full
                  h-12
                  px-4
                  rounded-2xl
                  border
                  border-stone-200
                  outline-none
                  focus:border-green-700
                "
              />

            </div>

            {/* UNIT */}
            <div>

              <label
                className="
                  block
                  text-sm
                  font-medium
                  text-stone-700
                  mb-2
                "
              >
                Unit
              </label>

              <input
                type="text"
                placeholder="Ex : 1kg / 25kg Bag"
                className="
                  w-full
                  h-12
                  px-4
                  rounded-2xl
                  border
                  border-stone-200
                  outline-none
                  focus:border-green-700
                "
              />

            </div>

            {/* STATUS */}
            <div>

              <label
                className="
                  block
                  text-sm
                  font-medium
                  text-stone-700
                  mb-2
                "
              >
                Status
              </label>

              <select
                className="
                  w-full
                  h-12
                  px-4
                  rounded-2xl
                  border
                  border-stone-200
                  outline-none
                  focus:border-green-700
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

        {/* DESCRIPTION */}
        <div>

          <label
            className="
              block
              text-sm
              font-medium
              text-stone-700
              mb-2
            "
          >
            Product Description
          </label>

          <textarea
            rows="5"
            placeholder="Write product description..."
            className="
              w-full
              px-4
              py-4
              rounded-2xl
              border
              border-stone-200
              outline-none
              resize-none
              focus:border-green-700
            "
          ></textarea>

        </div>

        {/* IMAGE */}
        <div>

          <label
            className="
              block
              text-sm
              font-medium
              text-stone-700
              mb-3
            "
          >
            Upload Product Image
          </label>

          <div
            className="
              border-2
              border-dashed
              border-stone-300
              rounded-3xl
              p-10
              flex
              flex-col
              items-center
              justify-center
              text-center
              bg-[#fafaf8]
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
                mb-4
              "
            >

              <Upload
                size={28}
                className="text-green-700"
              />

            </div>

            <h3 className="font-semibold text-stone-700">
              Upload Product Image
            </h3>

            <p className="text-sm text-stone-500 mt-2">
              PNG, JPG up to 5MB
            </p>

            <button
              type="button"
              className="
                mt-5
                px-5
                h-11
                rounded-2xl
                bg-green-800
                text-white
                text-sm
                font-medium
                hover:bg-green-900
                transition
              "
            >
              Choose File
            </button>

          </div>

        </div>

        {/* BUTTONS */}
        <div
          className="
            flex
            items-center
            justify-end
            gap-4
            pt-4
          "
        >

          <button
            type="button"
            className="
              h-12
              px-6
              rounded-2xl
              border
              border-stone-200
              text-stone-700
              hover:bg-stone-50
              transition
            "
          >
            Cancel
          </button>

          <button
            type="submit"
            className="
              h-12
              px-6
              rounded-2xl
              bg-green-800
              text-white
              font-medium
              hover:bg-green-900
              transition
            "
          >
            Save Product
          </button>

        </div>

      </form>

    </div>
  );
}

export default ProductForm;