import React from "react";
import {
  X,
  Plus,
  Minus,
  User,
  Settings,
  ShoppingBag,
  Package,
  ChevronDown,
  Save,
} from "lucide-react";

const EditOrderModal = ({ isOpen, onClose, order }) => {
  if (!isOpen || !order) return null;

  const items = order?.items?.length
    ? order.items
    : [
        {
          id: 1,
          name: "Sample Product",
          price: 280,
          unit: "kg",
          qty: 5,
        },
      ];

  const subtotal = order?.amount || 0;
  const discount = order?.discount || 0;
  const total = subtotal - discount;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 p-3 sm:p-4 md:p-6">
      <div className="mx-auto flex h-[calc(100vh-1.5rem)] sm:h-[calc(100vh-2rem)] md:h-[calc(100vh-3rem)] w-full max-w-7xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex w-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b px-4 py-4 sm:px-5">
            <div>
              <h2 className="text-lg font-bold sm:text-xl md:text-2xl">
                Edit Order {order?.id}
              </h2>
              <p className="text-xs text-gray-500 sm:text-sm">
                Update customer, items, and order settings
              </p>
            </div>

            <button
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:bg-gray-100"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-5">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Left */}
              <div className="space-y-4 lg:col-span-8">
                <div className="rounded-2xl border bg-white p-4">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 text-base font-semibold sm:text-lg">
                      <ShoppingBag size={18} />
                      Items Ordered
                    </h3>

                    <button className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700">
                      <Plus size={16} />
                      Add Product
                    </button>
                  </div>

                  <div className="space-y-3">
                    {items.map((item, index) => (
                      <div
                        key={item.id ?? item._id ?? `${item.name}-${index}`}
                        className="flex flex-col gap-3 rounded-2xl border border-green-100 bg-green-50/60 p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
                            <Package size={18} />
                          </div>

                          <div>
                            <h4 className="font-medium text-gray-900">
                              {item.name}
                            </h4>
                            <p className="text-sm text-gray-500">
                              ₹{item.price} / {item.unit}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <div className="flex items-center gap-2 rounded-xl border bg-white p-1">
                            <button className="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-gray-600 hover:bg-gray-50">
                              <Minus size={16} />
                            </button>
                            <span className="min-w-8 text-center font-semibold">
                              {item.qty}
                            </span>
                            <button className="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-gray-600 hover:bg-gray-50">
                              <Plus size={16} />
                            </button>
                          </div>

                          <h4 className="min-w-20 text-right text-base font-bold text-green-600">
                            ₹{item.price * item.qty}
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border bg-white p-4 lg:hidden">
                  <h3 className="mb-3 flex items-center gap-2 text-base font-semibold">
                    <Save size={18} />
                    Summary
                  </h3>

                  <div className="space-y-2 border-t pt-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">₹{subtotal}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Discount</span>
                      <span className="font-medium text-red-500">₹{discount}</span>
                    </div>
                    <div className="flex items-center justify-between border-t pt-3 text-lg font-bold text-green-600">
                      <span>Total</span>
                      <span>₹{total}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="space-y-4 lg:col-span-4">
                <div className="rounded-2xl border bg-white p-4">
                  <h3 className="mb-4 flex items-center gap-2 text-base font-semibold sm:text-lg">
                    <User size={18} />
                    Customer
                  </h3>

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-gray-500">
                    Full Name
                  </label>
                  <input
                    className="mb-3 w-full rounded-xl border px-4 py-3 outline-none transition focus:border-green-500"
                    defaultValue={order?.customer || ""}
                  />

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-gray-500">
                    Phone
                  </label>
                  <input
                    className="mb-3 w-full rounded-xl border px-4 py-3 outline-none transition focus:border-green-500"
                    defaultValue={order?.phone || ""}
                  />

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-gray-500">
                    Delivery Address
                  </label>
                  <textarea
                    rows={4}
                    className="w-full resize-none rounded-xl border px-4 py-3 outline-none transition focus:border-green-500"
                    defaultValue={order?.address || "Customer Address"}
                  />
                </div>

                <div className="rounded-2xl border bg-white p-4">
                  <h3 className="mb-4 flex items-center gap-2 text-base font-semibold sm:text-lg">
                    <Settings size={18} />
                    Order Settings
                  </h3>

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-gray-500">
                    Order Status
                  </label>
                  <div className="relative mb-3">
                    <select
                      className="w-full appearance-none rounded-xl border px-4 py-3 pr-10 outline-none transition focus:border-green-500"
                      defaultValue={order?.status || "Pending"}
                    >
                      <option>Pending</option>
                      <option>Processing</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                  </div>

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-gray-500">
                    Payment Method
                  </label>
                  <div className="relative mb-3">
                    <select
                      className="w-full appearance-none rounded-xl border px-4 py-3 pr-10 outline-none transition focus:border-green-500"
                      defaultValue={order?.payment || "COD"}
                    >
                      <option>Paid</option>
                      <option>Pending</option>
                      <option>COD</option>
                      <option>Refunded</option>
                    </select>
                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                  </div>

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-gray-500">
                    Discount (₹)
                  </label>
                  <input
                    type="number"
                    defaultValue={discount}
                    className="mb-3 w-full rounded-xl border px-4 py-3 outline-none transition focus:border-green-500"
                  />

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-gray-500">
                    Note
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Add delivery note..."
                    className="mb-4 w-full resize-none rounded-xl border px-4 py-3 outline-none transition focus:border-green-500"
                  />

                  <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-medium text-white transition hover:bg-green-700">
                    <Save size={18} />
                    Save Changes
                  </button>
                </div>

                <div className="hidden rounded-2xl border bg-white p-4 lg:block">
                  <h3 className="mb-3 flex items-center gap-2 text-base font-semibold">
                    <Save size={18} />
                    Summary
                  </h3>

                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">₹{subtotal}</span>
                  </div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-gray-600">Discount</span>
                    <span className="font-medium text-red-500">₹{discount}</span>
                  </div>
                  <div className="flex items-center justify-between border-t pt-3 text-xl font-bold text-green-600">
                    <span>Grand Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditOrderModal;