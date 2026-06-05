import {
  Search,
  Download,
} from "lucide-react";

function OrderFilters({
  search,
  setSearch,
  payment,
  setPayment,
  date,
  setDate,
  clearFilters,
}) {

  return (
    <div
      className="
        bg-white
        border
        border-stone-200
        rounded-3xl
        p-5
        space-y-4
      "
    >

      {/* SEARCH */}
      <div
        className="
          flex
          items-center
          gap-3
          h-14
          px-4
          rounded-2xl
          border
          border-stone-200
          bg-[#F8FAF8]
        "
      >

        <Search
          size={20}
          className="
            text-stone-400
          "
        />

        <input
          type="text"
          placeholder="
            Search by order ID,
            customer name...
          "
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="
            flex-1
            bg-transparent
            outline-none
            text-sm
          "
        />

      </div>

      {/* DATE */}
      <input
        type="date"
        value={date}
        onChange={(e) =>
          setDate(
            e.target.value
          )
        }
        className="
          w-full
          h-14
          px-4
          rounded-2xl
          border
          border-stone-200
          outline-none
        "
      />

      {/* PAYMENT */}
      <select
        value={payment}
        onChange={(e) =>
          setPayment(
            e.target.value
          )
        }
        className="
          w-full
          h-14
          px-4
          rounded-2xl
          border
          border-stone-200
          outline-none
        "
      >

        <option>
          All Payment
        </option>

        <option>
          Paid
        </option>

        <option>
          Pending
        </option>

        <option>
          COD
        </option>

        <option>
          Refunded
        </option>

      </select>

      {/* ACTIONS */}
      <div
        className="
          flex
          flex-wrap
          gap-3
        "
      >

        <button
          onClick={
            clearFilters
          }
          className="
            h-12
            px-5
            rounded-2xl
            border
            border-stone-200
            text-sm
            font-medium
            hover:bg-stone-50
          "
        >

          Clear Filters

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
            hover:bg-stone-50
          "
        >

          <Download
            size={18}
          />

          Export CSV

        </button>

      </div>

    </div>
  );
}

export default OrderFilters;