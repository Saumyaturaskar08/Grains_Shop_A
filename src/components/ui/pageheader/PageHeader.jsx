// function PageHeader({
//   title,
//   subtitle,
//   className = "",
// }) {

//   return (
//     <div className={`mb-5 ${className}`}>

//       {/* TITLE */}
//       <h1
//         className="
//           text-[26px]
//           sm:text-[30px]
//           font-semibold
//           text-[#101828]
//           leading-tight
//         "
//       >
//         {title}
//       </h1>

//       {/* SUBTITLE */}
//       <p
//         className="
//           text-sm
//           text-[#667085]
//           mt-1
//         "
//       >
//         {subtitle}
//       </p>

//     </div>
//   );
// }

// export default PageHeader;

import {
  ArrowLeft,
} from "lucide-react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

function PageHeader({
  title,
  subtitle,
  className = "",
}) {

  const navigate =
    useNavigate();

  const location =
    useLocation();

  return (
    <div
      className={`
        flex
        items-start
        gap-4
        mb-5
        ${className}
      `}
    >

      {/* BACK BUTTON */}
      {location.pathname !==
        "/dashboard" && (

        <button
          onClick={() =>
            navigate(-1)
          }
          className="
            w-11
            h-11
            min-w-[44px]
            rounded-2xl
            border
            border-stone-200
            bg-white
            flex
            items-center
            justify-center
            hover:bg-stone-50
            transition
            shadow-sm
          "
        >

          <ArrowLeft
            size={20}
            className="text-stone-700"
          />

        </button>
      )}

      {/* CONTENT */}
      <div>

        {/* TITLE */}
        <h1
          className="
            text-[26px]
            sm:text-[30px]
            font-semibold
            text-[#101828]
            leading-tight
          "
        >
          {title}
        </h1>

        {/* SUBTITLE */}
        <p
          className="
            text-sm
            text-[#667085]
            mt-1
          "
        >
          {subtitle}
        </p>

      </div>

    </div>
  );
}

export default PageHeader;