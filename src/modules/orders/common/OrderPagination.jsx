import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

function OrderPagination({
  currentPage,
  totalPages,
  setCurrentPage,
}) {

  const pages =
    Array.from(
      { length: totalPages },
      (_, i) => i + 1
    );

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
        sm:flex-row
        items-center
        justify-between
        gap-4
      "
    >

      {/* INFO */}
      <p
        className="
          text-sm
          text-stone-500
        "
      >
        Showing page{" "}
        <span className="font-semibold">
          {currentPage}
        </span>{" "}
        of{" "}
        <span className="font-semibold">
          {totalPages}
        </span>
      </p>

      {/* BUTTONS */}
      <div
        className="
          flex
          items-center
          gap-2
        "
      >

        {/* PREVIOUS */}
        <button
          disabled={
            currentPage === 1
          }
          onClick={() =>
            setCurrentPage(
              currentPage - 1
            )
          }
          className="
            w-10
            h-10
            rounded-xl
            border
            border-stone-200
            flex
            items-center
            justify-center
            disabled:opacity-50
            disabled:cursor-not-allowed
            hover:bg-stone-50
          "
        >

          <ChevronLeft
            size={18}
          />

        </button>

        {/* PAGE NUMBERS */}
        {pages.map((page) => (

          <button
            key={page}
            onClick={() =>
              setCurrentPage(page)
            }
            className={`
              w-10
              h-10
              rounded-xl
              text-sm
              font-medium
              transition
              ${
                currentPage ===
                page
                  ? "bg-green-800 text-white"
                  : "border border-stone-200 hover:bg-stone-50"
              }
            `}
          >

            {page}

          </button>
        ))}

        {/* NEXT */}
        <button
          disabled={
            currentPage ===
            totalPages
          }
          onClick={() =>
            setCurrentPage(
              currentPage + 1
            )
          }
          className="
            w-10
            h-10
            rounded-xl
            border
            border-stone-200
            flex
            items-center
            justify-center
            disabled:opacity-50
            disabled:cursor-not-allowed
            hover:bg-stone-50
          "
        >

          <ChevronRight
            size={18}
          />

        </button>

      </div>

    </div>
  );
}

export default OrderPagination;