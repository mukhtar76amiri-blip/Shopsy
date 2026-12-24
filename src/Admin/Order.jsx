import { initialOrders } from "../data/OrdersData";
import { useState } from "react";

function Orders() {
  const [orders, setOrders] = useState(initialOrders);

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold text-gray-800 dark:text-white">
        Orders Management
      </h1>

      <div className="overflow-x-auto rounded-2xl bg-white shadow-lg dark:bg-slate-800">
        <table className="w-full text-left">
          <thead className="bg-violet-100 dark:bg-slate-700">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Date</th>
              <th className="p-4">Items</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gray-100 dark:border-slate-700"
              >
                <td className="p-4">#{order.id}</td>
                <td className="p-4">
                  <p className="font-semibold">{order.customer}</p>
                  <p className="text-sm text-gray-500">{order.email}</p>
                </td>
                <td className="p-4">{order.date}</td>
                <td className="p-4">
                  {order.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  )}{" "}
                  Items
                </td>
                <td className="p-4 font-semibold">
                  ${order.total}
                </td>
                <td className="p-4">
                  <span className="rounded-full bg-violet-100 px-3 py-1 text-sm text-violet-700">
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
