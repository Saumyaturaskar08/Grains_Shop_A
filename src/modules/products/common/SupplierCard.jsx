import {
  Phone,
  Mail,
  MapPin,
  Truck,
  Building2,
  User2,
} from "lucide-react";

function SupplierCard() {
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
          Supplier Details
        </h2>

        <p className="text-stone-500 mt-2">
          Supplier and delivery information
        </p>

      </div>

      {/* SUPPLIER CARD */}
      <div
        className="
          border
          border-stone-200
          rounded-3xl
          p-5
          bg-[#fafaf8]
        "
      >

        {/* TOP */}
        <div className="flex items-center gap-4">

          {/* ICON */}
          <div
            className="
              w-16
              h-16
              rounded-2xl
              bg-green-100
              flex
              items-center
              justify-center
            "
          >

            <Building2
              size={30}
              className="text-green-700"
            />

          </div>

          {/* INFO */}
          <div>

            <h3 className="text-xl font-bold text-stone-800">
              Mahalakshmi Traders
            </h3>

            <p className="text-sm text-stone-500 mt-1">
              Grain & Pulses Supplier
            </p>

          </div>

        </div>

        {/* DETAILS */}
        <div className="mt-8 space-y-5">

          {/* OWNER */}
          <div className="flex items-center gap-4">

            <div
              className="
                w-12
                h-12
                rounded-2xl
                bg-blue-100
                flex
                items-center
                justify-center
              "
            >

              <User2
                size={22}
                className="text-blue-600"
              />

            </div>

            <div>

              <p className="text-xs text-stone-500">
                Supplier Owner
              </p>

              <h4 className="font-semibold text-stone-800 mt-1">
                Rajesh Sharma
              </h4>

            </div>

          </div>

          {/* PHONE */}
          <div className="flex items-center gap-4">

            <div
              className="
                w-12
                h-12
                rounded-2xl
                bg-green-100
                flex
                items-center
                justify-center
              "
            >

              <Phone
                size={22}
                className="text-green-700"
              />

            </div>

            <div>

              <p className="text-xs text-stone-500">
                Phone Number
              </p>

              <h4 className="font-semibold text-stone-800 mt-1">
                +91 9876543210
              </h4>

            </div>

          </div>

          {/* EMAIL */}
          <div className="flex items-center gap-4">

            <div
              className="
                w-12
                h-12
                rounded-2xl
                bg-amber-100
                flex
                items-center
                justify-center
              "
            >

              <Mail
                size={22}
                className="text-amber-600"
              />

            </div>

            <div>

              <p className="text-xs text-stone-500">
                Email Address
              </p>

              <h4 className="font-semibold text-stone-800 mt-1 break-all">
                supplier@gmail.com
              </h4>

            </div>

          </div>

          {/* LOCATION */}
          <div className="flex items-center gap-4">

            <div
              className="
                w-12
                h-12
                rounded-2xl
                bg-red-100
                flex
                items-center
                justify-center
              "
            >

              <MapPin
                size={22}
                className="text-red-600"
              />

            </div>

            <div>

              <p className="text-xs text-stone-500">
                Location
              </p>

              <h4 className="font-semibold text-stone-800 mt-1">
                Pune, Maharashtra
              </h4>

            </div>

          </div>

        </div>

      </div>

      {/* DELIVERY STATUS */}
      <div
        className="
          mt-6
          border
          border-stone-200
          rounded-3xl
          p-5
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

            <Truck
              size={28}
              className="text-green-700"
            />

          </div>

          <div>

            <h3 className="font-semibold text-stone-800">
              Delivery Status
            </h3>

            <p className="text-sm text-stone-500 mt-1">
              Next shipment arriving tomorrow
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default SupplierCard;