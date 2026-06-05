import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  {
    month: "Jan",
    revenue: 40,
    orders: 30,
  },
  {
    month: "Feb",
    revenue: 60,
    orders: 45,
  },
  {
    month: "Mar",
    revenue: 55,
    orders: 40,
  },
  {
    month: "Apr",
    revenue: 80,
    orders: 60,
  },
  {
    month: "May",
    revenue: 70,
    orders: 50,
  },
];

function SalesChart() {
  return (
    <div className="bg-white rounded-2xl border border-stone-200">

      <div className="p-5 border-b border-stone-200">

        <h2 className="text-xl font-semibold text-stone-800">
          Sales Overview
        </h2>

        <p className="text-sm text-stone-500 mt-1">
          Revenue vs Orders
        </p>

      </div>

      <div className="h-[320px] p-5">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <BarChart data={data}>

            <XAxis dataKey="month" />

            <Tooltip />

            <Bar
              dataKey="revenue"
              fill="#22c55e"
              radius={[6, 6, 0, 0]}
            />

            <Bar
              dataKey="orders"
              fill="#fde68a"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default SalesChart;