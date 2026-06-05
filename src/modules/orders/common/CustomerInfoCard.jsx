import {
  User,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

function CustomerInfoCard({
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
      <div
        className="
          flex
          items-center
          gap-3
          mb-6
        "
      >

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

          <User
            size={22}
            className="
              text-green-700
            "
          />

        </div>

        <div>

          <h2
            className="
              text-xl
              font-semibold
              text-stone-800
            "
          >
            Customer Info
          </h2>

          <p
            className="
              text-sm
              text-stone-500
            "
          >
            Customer details
          </p>

        </div>

      </div>

      {/* CUSTOMER */}
      <div className="space-y-5">

        {/* NAME */}
        <div>

          <p
            className="
              text-xs
              uppercase
              text-stone-400
              mb-1
            "
          >
            Customer Name
          </p>

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <User
              size={18}
              className="
                text-stone-500
              "
            />

            <span
              className="
                font-medium
                text-stone-800
              "
            >
              {order.customer}
            </span>

          </div>

        </div>

        {/* PHONE */}
        <div>

          <p
            className="
              text-xs
              uppercase
              text-stone-400
              mb-1
            "
          >
            Mobile Number
          </p>

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <Phone
              size={18}
              className="
                text-stone-500
              "
            />

            <span>
              {order.phone}
            </span>

          </div>

        </div>

        {/* EMAIL */}
        <div>

          <p
            className="
              text-xs
              uppercase
              text-stone-400
              mb-1
            "
          >
            Email Address
          </p>

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <Mail
              size={18}
              className="
                text-stone-500
              "
            />

            <span>
              ramesh@gmail.com
            </span>

          </div>

        </div>

        {/* ADDRESS */}
        <div>

          <p
            className="
              text-xs
              uppercase
              text-stone-400
              mb-1
            "
          >
            Delivery Address
          </p>

          <div
            className="
              flex
              items-start
              gap-3
            "
          >

            <MapPin
              size={18}
              className="
                text-stone-500
                mt-1
              "
            />

            <div>

              <p>
                Shop No. 12,
                Market Yard
              </p>

              <p>
                Pune,
                Maharashtra
              </p>

              <p>
                411037
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CustomerInfoCard;