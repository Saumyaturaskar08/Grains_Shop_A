import {
  Save,
  XCircle,
  UserRound,
} from "lucide-react";

function UpdateOrderCard({
  order,
}) {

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

        <h2
          className="
            text-xl
            font-semibold
            text-stone-800
          "
        >
          Update Order
        </h2>

        <p
          className="
            text-sm
            text-stone-500
            mt-1
          "
        >
          Manage order status
        </p>

      </div>

      <div className="space-y-5">

        {/* STATUS */}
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
            Order Status
          </label>

          <select
            defaultValue={
              order.status
            }
            className="
              w-full
              h-12
              px-4
              rounded-2xl
              border
              border-stone-200
              outline-none
              focus:border-green-600
            "
          >

            <option>
              Pending
            </option>

            <option>
              Processing
            </option>

            <option>
              Shipped
            </option>

            <option>
              Delivered
            </option>

            <option>
              Cancelled
            </option>

          </select>

        </div>

        {/* DELIVERY PARTNER */}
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
            Delivery Partner
          </label>

          <div
            className="
              relative
            "
          >

            <UserRound
              size={18}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-stone-400
              "
            />

            <input
              type="text"
              placeholder="Assign partner"
              defaultValue="Rahul Delivery"
              className="
                w-full
                h-12
                pl-11
                pr-4
                rounded-2xl
                border
                border-stone-200
                outline-none
                focus:border-green-600
              "
            />

          </div>

        </div>

        {/* NOTES */}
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
            Notes
          </label>

          <textarea
            rows={4}
            placeholder="Add order note..."
            className="
              w-full
              rounded-2xl
              border
              border-stone-200
              p-4
              resize-none
              outline-none
              focus:border-green-600
            "
          />

        </div>

        {/* BUTTONS */}
        <div
          className="
            flex
            flex-col
            gap-3
            pt-2
          "
        >

          <button
            className="
              h-12
              rounded-2xl
              bg-green-800
              hover:bg-green-900
              text-white
              font-medium
              flex
              items-center
              justify-center
              gap-2
              transition
            "
          >

            <Save
              size={18}
            />

            Save Changes

          </button>

          <button
            className="
              h-12
              rounded-2xl
              border
              border-red-200
              text-red-600
              hover:bg-red-50
              font-medium
              flex
              items-center
              justify-center
              gap-2
              transition
            "
          >

            <XCircle
              size={18}
            />

            Cancel Order

          </button>

        </div>

      </div>

    </div>
  );
}

export default UpdateOrderCard;