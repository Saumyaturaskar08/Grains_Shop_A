import { useState } from "react";

import PageHeader from "../../components/ui/pageheader/PageHeader";

import {
  Save,
  Undo2,
  ImagePlus,
} from "lucide-react";

function EditProduct() {

  const originalData = {
    productName:
      "Basmati Rice (Premium Grade A)",

    category: "Rice",

    subCategory:
      "Long grain",

    description:
      "Premium long-grain Basmati rice sourced directly from Punjab farms. Aged 2 years for enhanced aroma. Grade-A quality, export standard.",

    price: "1950",

    mrp: "2100",

    costPrice: "1400",

    unit: "kg",

    packSize: "25",

    gst: "5%",

    sku: "GRN-001",

    stock: "180",

    minStock: "50",

    status: "Active",

    supplier:
      "Punjab Agro Traders",

    origin:
      "Punjab, India",
  };

  const [formData, setFormData] =
    useState(originalData);

  /* CHECK FIELD CHANGED */
  const isChanged = (field) => {
    return (
      formData[field] !==
      originalData[field]
    );
  };

  /* CHECK ANY CHANGE */
  const hasChanges =
    JSON.stringify(formData) !==
    JSON.stringify(originalData);

  /* INPUT STYLE */
  const inputStyle = (field) =>
    `
      w-full
      h-14
      rounded-2xl
      px-4
      outline-none
      transition
      ${
        isChanged(field)
          ? "border-2 border-green-700 bg-green-50"
          : "border border-stone-200 bg-white"
      }
    `;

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
          title="Edit Product"
          subtitle="Basmati Rice (Premium) • SKU: GRN-001"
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
              flex
              items-center
              gap-2
              text-sm
              font-medium
            "
          >

            <Undo2 size={18} />

            Discard Changes

          </button>

          <button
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
            "
          >

            <Save size={18} />

            Save Changes

          </button>

        </div>

      </div>

      {/* ALERT */}
      {hasChanges && (

        <div
          className="
            bg-[#FFF7D6]
            border
            border-[#F5C451]
            rounded-2xl
            px-5
            py-4
            flex
            items-center
            gap-3
          "
        >

          <div
            className="
              w-3
              h-3
              rounded-full
              bg-[#F59E0B]
            "
          />

          <p
            className="
              text-sm
              font-medium
              text-[#8A5B00]
            "
          >
            Fields highlighted in green
            have been modified. Save to
            apply changes.
          </p>

        </div>
      )}

      {/* BODY */}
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
                    block
                    mb-2
                  "
                >
                  Product Name *
                </label>

                <input
                  type="text"
                  value={
                    formData.productName
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      productName:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "productName"
                  )}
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
                    value={
                      formData.category
                    }
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category:
                          e.target.value,
                      })
                    }
                    className={inputStyle(
                      "category"
                    )}
                  >

                    <option>
                      Rice
                    </option>

                    <option>
                      Pulses
                    </option>

                    <option>
                      Oils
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

                  <input
                    type="text"
                    value={
                      formData.subCategory
                    }
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        subCategory:
                          e.target.value,
                      })
                    }
                    className={inputStyle(
                      "subCategory"
                    )}
                  />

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
                  value={
                    formData.description
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description:
                        e.target.value,
                    })
                  }
                  className={`
                    w-full
                    rounded-2xl
                    p-4
                    outline-none
                    resize-none
                    ${
                      isChanged(
                        "description"
                      )
                        ? "border-2 border-green-700 bg-green-50"
                        : "border border-stone-200"
                    }
                  `}
                />

              </div>

            </div>

          </div>

          {/* PRICING */}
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

                <label className="text-sm block mb-2">
                  Selling Price (₹)
                </label>

                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      price:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "price"
                  )}
                />

              </div>

              <div>

                <label className="text-sm block mb-2">
                  MRP (₹)
                </label>

                <input
                  type="number"
                  value={formData.mrp}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      mrp:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "mrp"
                  )}
                />

              </div>

              <div>

                <label className="text-sm block mb-2">
                  Cost Price (₹)
                </label>

                <input
                  type="number"
                  value={formData.costPrice}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      costPrice:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "costPrice"
                  )}
                />

              </div>

              <div>

                <label className="text-sm block mb-2">
                  Unit *
                </label>

                <select
                  value={formData.unit}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      unit:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "unit"
                  )}
                >

                  <option value="kg">
                    kg
                  </option>

                  <option value="gram">
                    gram
                  </option>

                  <option value="litre">
                    litre
                  </option>

                </select>

              </div>

              <div>

                <label className="text-sm block mb-2">
                  Pack Size
                </label>

                <input
                  type="text"
                  value={
                    formData.packSize
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      packSize:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "packSize"
                  )}
                />

              </div>

              <div>

                <label className="text-sm block mb-2">
                  GST %
                </label>

                <select
                  value={formData.gst}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      gst:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "gst"
                  )}
                >

                  <option value="0%">
                    0%
                  </option>

                  <option value="5%">
                    5%
                  </option>

                  <option value="12%">
                    12%
                  </option>

                </select>

              </div>

            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="space-y-6">

          {/* PRODUCT IMAGES */}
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
                text-stone-800
                mb-6
              "
            >
              Product Images
            </h2>

            <div className="space-y-4">

              <div className="flex gap-4">

                <div
                  className="
                    w-24
                    h-24
                    rounded-2xl
                    border-2
                    border-green-700
                    bg-[#F8F8F4]
                    flex
                    items-center
                    justify-center
                    text-4xl
                  "
                >
                  🌾
                </div>

                <div
                  className="
                    w-24
                    h-24
                    rounded-2xl
                    border
                    border-stone-200
                    bg-[#F8F8F4]
                    flex
                    items-center
                    justify-center
                    text-4xl
                  "
                >
                  📦
                </div>

                <button
                  className="
                    w-24
                    h-24
                    rounded-2xl
                    border-2
                    border-dashed
                    border-stone-300
                    flex
                    items-center
                    justify-center
                  "
                >

                  <ImagePlus
                    size={24}
                    className="text-stone-400"
                  />

                </button>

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
                text-stone-800
                mb-6
              "
            >
              Inventory
            </h2>

            <div className="space-y-5">

              <div>

                <label className="text-sm block mb-2">
                  SKU / Product Code
                </label>

                <input
                  type="text"
                  value={formData.sku}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      sku:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "sku"
                  )}
                />

              </div>

              <div>

                <label className="text-sm block mb-2">
                  Current Stock
                </label>

                <input
                  type="number"
                  value={formData.stock}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      stock:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "stock"
                  )}
                />

              </div>

              <div>

                <label className="text-sm block mb-2">
                  Minimum Stock Alert
                </label>

                <input
                  type="number"
                  value={
                    formData.minStock
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      minStock:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "minStock"
                  )}
                />

              </div>

              <div>

                <label className="text-sm block mb-2">
                  Status
                </label>

                <select
                  value={
                    formData.status
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "status"
                  )}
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
                text-stone-800
                mb-6
              "
            >
              Supplier Info
            </h2>

            <div className="space-y-5">

              <div>

                <label className="text-sm block mb-2">
                  Supplier Name
                </label>

                <input
                  type="text"
                  value={
                    formData.supplier
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      supplier:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "supplier"
                  )}
                />

              </div>

              <div>

                <label className="text-sm block mb-2">
                  Origin / State
                </label>

                <input
                  type="text"
                  value={
                    formData.origin
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      origin:
                        e.target.value,
                    })
                  }
                  className={inputStyle(
                    "origin"
                  )}
                />

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EditProduct;