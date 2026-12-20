
import { motion } from "framer-motion";
import {
  FaBox,
  FaShoppingBag,
  FaUsers,
  FaDollarSign,
  FaArrowUp,
} from "react-icons/fa";

const stats = [
  {
    title: "Total Products",
    value: "120",
    icon: FaBox,
    color: "from-violet-600 to-purple-500",
    growth: "+12%",
  },
  {
    title: "Total Orders",
    value: "85",
    icon: FaShoppingBag,
    color: "from-blue-500 to-cyan-500",
    growth: "+8%",
  },
  {
    title: "Total Users",
    value: "240",
    icon: FaUsers,
    color: "from-pink-500 to-rose-500",
    growth: "+15%",
  },
  {
    title: "Total Revenue",
    value: "$4,500",
    icon: FaDollarSign,
    color: "from-emerald-500 to-green-500",
    growth: "+10%",
  },
];

const orders = [
  { id: "#ORD-001", customer: "John Doe", product: "Laptop", amount: "$850", status: "Delivered" },
  { id: "#ORD-002", customer: "Sarah Smith", product: "Headphones", amount: "$120", status: "Pending" },
  { id: "#ORD-003", customer: "David Lee", product: "Smart Watch", amount: "$200", status: "Shipped" },
  { id: "#ORD-004", customer: "Emma Wilson", product: "Keyboard", amount: "$75", status: "Delivered" },
];

function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Heading */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Welcome to your Shopsy admin dashboard.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-[#1E293B]"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {item.title}
                  </p>
                  <h2 className="mt-3 text-2xl font-extrabold text-gray-900 dark:text-white">
                    {item.value}
                  </h2>
                </div>

                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg`}>
                  <Icon size={20} />
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-emerald-500">
                <FaArrowUp />
                {item.growth}
                <span className="font-normal text-gray-400">
                  compared to last month
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm dark:border-gray-700 dark:bg-[#1E293B]">

        <div className="border-b border-gray-100 p-5 dark:border-gray-700">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Recent Orders
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Latest customer orders
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-purple-50 dark:bg-gray-800">
              <tr className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Product</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-t border-gray-100 text-sm dark:border-gray-700"
                >
                  <td className="p-4 font-semibold text-purple-600 dark:text-purple-400">
                    {order.id}
                  </td>
                  <td className="p-4 text-gray-700 dark:text-gray-200">
                    {order.customer}
                  </td>
                  <td className="p-4 text-gray-700 dark:text-gray-200">
                    {order.product}
                  </td>
                  <td className="p-4 font-semibold text-gray-900 dark:text-white">
                    {order.amount}
                  </td>
                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        order.status === "Delivered"
                          ? "bg-emerald-100 text-emerald-700"
                          : order.status === "Pending"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
