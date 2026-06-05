import StatCard from "../../components/ui/dashboard/StatCard";

import SalesChart from "../../components/ui/dashboard/SalesChart";

import TopProducts from "../../components/ui/dashboard/TopProducts";

import RecentOrders from "../../components/ui/dashboard/RecentOrders";

import LowStock from "../../components/ui/dashboard/LowStock";

import PageHeader from "../../components/ui/pageheader/PageHeader";

function Dashboard() {
  return (
    <div className="space-y-5">

      {/* HEADER */}
      <div>

        {/* <h1 className="text-3xl font-bold text-stone-800">
          Dashboard
        </h1>

        <p className="text-stone-500 mt-1">
          Welcome back to your
          grain shop management
          system
        </p> */}

        <PageHeader
  title="Dashboard"
  subtitle="Welcome back to your grain shop management system"
/>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          title="Total Revenue"
          value="₹2,84,500"
          icon="💰"
          color="green"
          growth="+12.4%"
        />

        <StatCard
          title="Total Orders"
          value="1,248"
          icon="🛒"
          color="amber"
          growth="+8.1%"
        />

        <StatCard
          title="Customers"
          value="386"
          icon="👥"
          color="blue"
          growth="+5.3%"
        />

        <StatCard
          title="Low Stock"
          value="5"
          icon="⚠️"
          color="red"
          growth="Need Refill"
        />

      </div>

      {/* CHART + PRODUCTS */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.7fr_1fr] gap-5">

        <SalesChart />

        <TopProducts />

      </div>

      {/* ORDERS + STOCK */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-5">

        <RecentOrders />

        <LowStock />

      </div>

    </div>
  );
}

export default Dashboard;