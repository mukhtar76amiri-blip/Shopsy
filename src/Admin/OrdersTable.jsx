
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPackage,
  FiDollarSign,
  FiTrash2,
  FiShoppingBag,
} from "react-icons/fi";

function OrdersTable({
  orders,
  handleStatusChange,
  confirmDelete,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800"
    >
      {/* Header */}
      <div className="flex min-w-0 flex-col justify-between gap-3 border-b border-gray-100 p-4 dark:border-slate-700 sm:flex-row sm:items-center sm:p-5">
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-gray-800 dark:text-white">
            All Orders
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            View and manage customer orders
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <FiPackage size={18} />
          {orders.length} Orders Found
        </div>
      </div>

      {/* Mobile and Tablet */}
      <div className="grid w-full min-w-0 grid-cols-1 gap-3 p-3 xl:hidden sm:p-4">
        <AnimatePresence mode="popLayout">
          {orders.map((order) => (
            <motion.div
              key={order.id}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.25 }}
              className="w-full min-w-0 rounded-xl border border-gray-100 p-4 dark:border-slate-700"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-violet-600 dark:text-violet-400">
                  #{order.id}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    order.status === "Pending"
                      ? "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400"
                      : order.status === "Processing"
                      ? "bg-sky-100 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400"
                      : "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="mt-3 min-w-0">
                <p className="break-words font-semibold text-gray-800 dark:text-white">
                  {order.customer}
                </p>

                <p className="mt-1 break-all text-xs text-gray-500 dark:text-gray-400">
                  {order.email}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-gray-400">Date</p>
                  <p className="mt-1 break-words text-sm text-gray-700 dark:text-gray-300">
                    {order.date}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-400">Items</p>
                  <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                    {order.items.reduce(
                      (sum, item) => sum + item.quantity,
                      0
                    )}{" "}
                    Items
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-3 dark:border-slate-700">
                <div>
                  <p className="text-xs text-gray-400">Total</p>
                  <p className="mt-1 flex items-center font-bold text-gray-800 dark:text-white">
                    <FiDollarSign className="text-emerald-500" />
                    {order.total}
                  </p>
                </div>

                <select
                  value={order.status}
                  onChange={(e) =>
                    handleStatusChange(order.id, e.target.value)
                  }
                  className="max-w-full rounded-lg border border-gray-200 bg-white px-2 py-2 text-xs outline-none focus:border-violet-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>

              <button
                onClick={() => confirmDelete(order)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
              >
                <FiTrash2 size={16} />
                Delete Order
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Desktop Table */}
      <div className="hidden w-full min-w-0 max-w-full overflow-hidden xl:block">
        <table className="w-full max-w-full table-fixed border-collapse text-left">
          <colgroup>
            <col style={{ width: "10%" }} />
            <col style={{ width: "19%" }} />
            <col style={{ width: "12%" }} />
            <col style={{ width: "11%" }} />
            <col style={{ width: "10%" }} />
            <col style={{ width: "20%" }} />
            <col style={{ width: "18%" }} />
          </colgroup>

          <thead>
            <tr className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500 dark:bg-slate-700/60 dark:text-gray-300">
              <th className="break-words px-2 py-4">Order ID</th>
              <th className="break-words px-2 py-4">Customer</th>
              <th className="break-words px-2 py-4">Date</th>
              <th className="break-words px-2 py-4">Items</th>
              <th className="break-words px-2 py-4">Total</th>
              <th className="break-words px-2 py-4">Status</th>
              <th className="break-words px-2 py-4 text-center">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            <AnimatePresence mode="popLayout">
              {orders.map((order) => (
                <motion.tr
                  key={order.id}
                  layout
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.25 }}
                  className="border-b border-gray-100 transition-colors hover:bg-violet-50/50 dark:border-slate-700 dark:hover:bg-slate-700/40"
                >
                  <td className="min-w-0 break-words px-2 py-4 text-sm">
                    <span className="font-bold text-violet-600 dark:text-violet-400">
                      #{order.id}
                    </span>
                  </td>

                  <td className="min-w-0 break-words px-2 py-4">
                    <p className="break-words text-sm font-semibold text-gray-800 dark:text-white">
                      {order.customer}
                    </p>
                    <p className="mt-1 break-all text-xs text-gray-500 dark:text-gray-400">
                      {order.email}
                    </p>
                  </td>

                  <td className="min-w-0 break-words px-2 py-4 text-xs text-gray-600 dark:text-gray-300">
                    {order.date}
                  </td>

                  <td className="min-w-0 px-2 py-4">
                    <span className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-gray-100 px-2 py-2 text-xs font-medium text-gray-700 dark:bg-slate-700 dark:text-gray-200">
                      <FiPackage className="shrink-0" size={14} />
                      {order.items.reduce(
                        (sum, item) => sum + item.quantity,
                        0
                      )}{" "}
                      Items
                    </span>
                  </td>

                  <td className="min-w-0 px-2 py-4">
                    <div className="flex flex-wrap items-center gap-1 text-sm font-bold text-gray-800 dark:text-white">
                      <FiDollarSign className="shrink-0 text-emerald-500" />
                      {order.total}
                    </div>
                  </td>

                  <td className="min-w-0 px-2 py-4">
                    <div className="flex min-w-0 flex-col items-start gap-2">
                      <span
                        className={`max-w-full rounded-full px-2 py-1 text-xs font-bold ${
                          order.status === "Pending"
                            ? "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400"
                            : order.status === "Processing"
                            ? "bg-sky-100 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400"
                            : "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                        }`}
                      >
                        {order.status}
                      </span>

                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                        className="w-full min-w-0 max-w-full rounded-lg border border-gray-200 bg-white px-1 py-2 text-xs outline-none transition focus:border-violet-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>
                  </td>

                  <td className="min-w-0 px-1 py-4 text-center">
                    <button
                      onClick={() => confirmDelete(order)}
                      className="inline-flex max-w-full items-center justify-center gap-1 rounded-xl bg-red-50 px-2 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
                    >
                      <FiTrash2 className="shrink-0" size={14} />
                      Delete
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {orders.length === 0 && (
        <div className="px-5 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
            <FiShoppingBag size={30} />
          </div>

          <h3 className="mt-4 font-bold text-gray-800 dark:text-white">
            No Orders Found
          </h3>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            There are currently no orders to display.
          </p>
        </div>
      )}
    </motion.div>
  );
}

export default OrdersTable;
