const products = [
  {
    id: 1,
    name: "Basmati Rice",
    sales: "₹48,200",
    emoji: "🌾",
  },
  {
    id: 2,
    name: "Toor Dal",
    sales: "₹32,600",
    emoji: "🫘",
  },
  {
    id: 3,
    name: "Sunflower Oil",
    sales: "₹28,400",
    emoji: "🌻",
  },
];

function TopProducts() {
  return (
    <div className="bg-white rounded-2xl border border-stone-200">

      <div className="p-5 border-b border-stone-200">

        <h2 className="text-xl font-semibold text-stone-800">
          Top Products
        </h2>

      </div>

      <div className="p-4 space-y-4">

        {products.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between"
          >

            <div className="flex items-center gap-3">

              <div className="text-3xl">
                {item.emoji}
              </div>

              <div>

                <h3 className="font-medium text-stone-800">
                  {item.name}
                </h3>

                <p className="text-sm text-stone-500">
                  Best Seller
                </p>

              </div>

            </div>

            <h4 className="font-semibold text-stone-800">
              {item.sales}
            </h4>

          </div>
        ))}

      </div>

    </div>
  );
}

export default TopProducts;