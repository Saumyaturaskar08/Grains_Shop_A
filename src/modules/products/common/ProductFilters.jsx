import {
  Search,
  SlidersHorizontal,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

function ProductFilters({
  search,
  setSearch,
  category,
  setCategory,
  status,
  setStatus,
  sort,
  setSort,
}) {

  const navigate =
    useNavigate();

  return (
    <div
      className="
        bg-white
        border
        border-stone-200
        rounded-3xl
        p-4
        flex
        flex-col
        gap-4
      "
    >

      {/* TOP */}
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

        {/* LEFT */}
        <div
          className="
            flex
            flex-col
            lg:flex-row
            gap-4
            w-full
          "
        >

          {/* SEARCH */}
          <div
            className="
              flex
              items-center
              gap-3
              h-12
              px-4
              rounded-2xl
              border
              border-stone-200
              bg-[#f8faf8]
              flex-1
            "
          >

            <Search
              size={18}
              className="text-stone-500"
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search product..."
              className="
                bg-transparent
                outline-none
                text-sm
                w-full
              "
            />

          </div>

          {/* CATEGORY */}
          <select
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value
              )
            }
            className="
              h-12
              px-4
              rounded-2xl
              border
              border-stone-200
              text-sm
              outline-none
            "
          >

            <option>
              All Categories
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

          {/* STATUS */}
          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value
              )
            }
            className="
              h-12
              px-4
              rounded-2xl
              border
              border-stone-200
              text-sm
              outline-none
            "
          >

            <option>
              All Status
            </option>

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

          {/* SORT */}
          <select
            value={sort}
            onChange={(e) =>
              setSort(
                e.target.value
              )
            }
            className="
              h-12
              px-4
              rounded-2xl
              border
              border-stone-200
              text-sm
              outline-none
            "
          >

            <option>
              Newest
            </option>

            <option>
              Price Low
            </option>

            <option>
              Price High
            </option>

            <option>
              Stock Low
            </option>

          </select>

        </div>

        {/* BUTTONS */}
        <div className="flex items-center gap-3">

          <button
            className="
              h-12
              px-5
              rounded-2xl
              border
              border-stone-200
              flex
              items-center
              gap-2
              text-sm
              font-medium
            "
          >

            <SlidersHorizontal
              size={18}
            />

            Filters

          </button>

          <button
            onClick={() =>
              navigate(
                "/products/add"
              )
            }
            className="
              h-12
              px-5
              rounded-2xl
              bg-green-800
              text-white
              text-sm
              font-medium
            "
          >
            + Add Product
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductFilters;