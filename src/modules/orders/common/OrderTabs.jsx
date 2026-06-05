function OrderTabs({
  activeTab,
  setActiveTab,
}) {

  const tabs = [
    "All Orders",
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  return (
    <div
      className="
        bg-[#F2FBF3]
        border
        border-green-100
        rounded-3xl
        p-2
        flex
        items-center
        gap-2
        overflow-x-auto
        scrollbar-hide
      "
    >

      {tabs.map((tab) => (

        <button
          key={tab}
          onClick={() =>
            setActiveTab(tab)
          }
          className={`
            px-5
            py-3
            rounded-2xl
            text-sm
            font-medium
            whitespace-nowrap
            transition-all
            ${
              activeTab === tab
                ? "bg-white text-green-800 shadow-sm"
                : "text-stone-500 hover:text-green-700"
            }
          `}
        >

          {tab}

        </button>

      ))}

    </div>
  );
}

export default OrderTabs;