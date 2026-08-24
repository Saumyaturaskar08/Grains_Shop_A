import { useState } from "react";

import PageHeader from "../../components/ui/pageheader/PageHeader";

import OrderStats from "./common/OrderStats";

import OrderTabs from "./common/OrderTabs";

import OrderFilters from "./common/OrderFilters";

import OrdersTable from "./common/OrdersTable";

import OrderPagination from "./common/OrderPagination";

import EditOrderModal from "./common/EditOrderModal";

import { ordersData } from "./data/ordersData";

function Orders() {

  const [activeTab, setActiveTab] =
    useState("All Orders");

  const [search, setSearch] =
    useState("");

  const [payment, setPayment] =
    useState("All Payment");

  const [date, setDate] =
    useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

    const [openEdit, setOpenEdit] =
  useState(false);

  const [selectedOrder, setSelectedOrder] =
  useState(null);

  const itemsPerPage = 5;

  /* FILTER */
  let filteredOrders =
    [...ordersData];

  /* TAB */
  if (
    activeTab !==
    "All Orders"
  ) {

    filteredOrders =
      filteredOrders.filter(
        (order) =>
          order.status ===
          activeTab
      );
  }

  /* SEARCH */
  if (search) {

    filteredOrders =
      filteredOrders.filter(
        (order) =>
          order.id
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          order.customer
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );
  }

  /* PAYMENT */
  if (
    payment !==
    "All Payment"
  ) {

    filteredOrders =
      filteredOrders.filter(
        (order) =>
          order.payment ===
          payment
      );
  }

  /* DATE */
  if (date) {

    filteredOrders =
      filteredOrders.filter(
        (order) =>
          order.date.includes(
            "May 2026"
          )
      );
  }

  /* PAGINATION */
  const totalPages =
    Math.ceil(
      filteredOrders.length /
        itemsPerPage
    );

  const startIndex =
    (currentPage - 1) *
    itemsPerPage;

  const paginatedOrders =
    filteredOrders.slice(
      startIndex,
      startIndex +
        itemsPerPage
    );

  /* CLEAR */
  const clearFilters = () => {

    setSearch("");

    setPayment(
      "All Payment"
    );

    setDate("");

    setActiveTab(
      "All Orders"
    );
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <PageHeader
        title="Orders"
        subtitle="Manage and track all the customer orders"
      />

      {/* STATS */}
      <OrderStats />

      {/* TABS */}
      <OrderTabs
        activeTab={
          activeTab
        }
        setActiveTab={
          setActiveTab
        }
      />

      {/* FILTERS */}
      <OrderFilters
        search={search}
        setSearch={
          setSearch
        }
        payment={
          payment
        }
        setPayment={
          setPayment
        }
        date={date}
        setDate={
          setDate
        }
        clearFilters={
          clearFilters
        }
      />

      {/* TABLE */}
  <OrdersTable
  orders={paginatedOrders}
  onEdit={(order) => {
    setSelectedOrder(order);
    setOpenEdit(true);
  }}
/>



      {/* PAGINATION */}
      <OrderPagination
        currentPage={
          currentPage
        }
        totalPages={
          totalPages
        }
        setCurrentPage={
          setCurrentPage
        }
      />

    <EditOrderModal
  isOpen={openEdit}
  order={selectedOrder}
  onClose={() =>
    setOpenEdit(false)
  }
/>

    </div>
  );
}

export default Orders;