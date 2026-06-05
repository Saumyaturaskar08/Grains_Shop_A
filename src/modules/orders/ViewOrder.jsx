import { useParams } from "react-router-dom";

import PageHeader from "../../components/ui/pageheader/PageHeader";

import OrderHeaderCard from "./common/OrderHeaderCard";

import OrderItemsCard from "./common/OrderItemsCard";

import CustomerInfoCard from "./common/CustomerInfoCard";

import PaymentInfoCard from "./common/PaymentInfoCard";

import OrderTimelineCard from "./common/OrderTimelineCard";

import UpdateOrderCard from "./common/UpdateOrderCard";

import { ordersData } from "./data/ordersData";

function ViewOrder() {

  const { id } =
    useParams();

  const order =
    ordersData.find(
      (item) =>
        item.id === id
    );

  if (!order) {

    return (
      <div
        className="
          bg-white
          border
          border-stone-200
          rounded-3xl
          p-10
          text-center
        "
      >

        <h2
          className="
            text-2xl
            font-bold
            text-stone-800
          "
        >
          Order Not Found
        </h2>

        <p
          className="
            text-stone-500
            mt-2
          "
        >
          Invalid order id.
        </p>

      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <PageHeader
        title="Order Details"
        subtitle={`Complete details for ${order.id}`}
      />

      {/* HEADER CARD */}
      <OrderHeaderCard
        order={order}
      />

      {/* CONTENT */}
      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-3
          gap-6
        "
      >

        {/* LEFT SIDE */}
        <div
          className="
            xl:col-span-2
            space-y-6
          "
        >

          <OrderItemsCard
            order={order}
          />

          <OrderTimelineCard
            order={order}
          />

        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">

          <CustomerInfoCard
            order={order}
          />

          <PaymentInfoCard
            order={order}
          />

          <UpdateOrderCard
            order={order}
          />

        </div>

      </div>

    </div>
  );
}

export default ViewOrder;