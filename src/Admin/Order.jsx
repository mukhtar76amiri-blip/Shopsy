
import { initialOrders } from "../data/OrdersData";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
    FiShoppingBag,
    FiClock,
    FiTruck,
    FiCheckCircle,
    FiTrash2,
    FiPackage,
    FiCalendar,
    FiDollarSign,
    FiAlertTriangle,
    FiEye,
    FiX,
    FiUser,
    FiMail,
} from "react-icons/fi";

function Orders() {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [orderToDelete, setOrderToDelete] = useState(null);
    const [selectedOrderId, setSelectedOrderId] = useState(null);

    const [orders, setOrders] = useState(() => {
        const savedOrders = localStorage.getItem("shopsy-orders");

        if (savedOrders) {
            try {
                return JSON.parse(savedOrders);
            } catch {
                return initialOrders;
            }
        }

        return initialOrders;
    });

    useEffect(() => {
        localStorage.setItem("shopsy-orders", JSON.stringify(orders));
    }, [orders]);

    const selectedOrder = orders.find(
        (order) => order.id === selectedOrderId
    );

    function handleStatusChange(orderId, newStatus) {
        setOrders((prevOrders) =>
            prevOrders.map((order) =>
                order.id === orderId
                    ? { ...order, status: newStatus }
                    : order
            )
        );
    }

    function confirmDelete(order) {
        setOrderToDelete(order);
        setShowDeleteModal(true);
    }

    function handleDelete() {
        if (!orderToDelete) return;

        setOrders((prevOrders) =>
            prevOrders.filter(
                (order) => order.id !== orderToDelete.id
            )
        );

        if (selectedOrderId === orderToDelete.id) {
            setSelectedOrderId(null);
        }

        setShowDeleteModal(false);
        setOrderToDelete(null);
    }

    function cancelDelete() {
        setShowDeleteModal(false);
        setOrderToDelete(null);
    }

    function getStatusStyle(status) {
        if (status === "Pending") {
            return "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400";
        }

        if (status === "Processing") {
            return "bg-sky-100 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400";
        }

        return "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400";
    }

    const pendingOrders = orders.filter(
        (order) => order.status === "Pending"
    ).length;

    const processingOrders = orders.filter(
        (order) => order.status === "Processing"
    ).length;

    const deliveredOrders = orders.filter(
        (order) => order.status === "Delivered"
    ).length;

    const stats = [
        {
            title: "Total Orders",
            value: orders.length,
            icon: FiShoppingBag,
            color: "from-violet-500 to-purple-600",
            shadow: "shadow-violet-500/20",
        },
        {
            title: "Pending",
            value: pendingOrders,
            icon: FiClock,
            color: "from-orange-400 to-amber-500",
            shadow: "shadow-orange-500/20",
        },
        {
            title: "Processing",
            value: processingOrders,
            icon: FiTruck,
            color: "from-sky-500 to-blue-600",
            shadow: "shadow-blue-500/20",
        },
        {
            title: "Delivered",
            value: deliveredOrders,
            icon: FiCheckCircle,
            color: "from-emerald-500 to-green-600",
            shadow: "shadow-green-500/20",
        },
    ];

    return (
        <div className="min-h-screen p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
            >
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-lg shadow-violet-500/20">
                        <FiShoppingBag size={23} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-extrabold text-gray-800 dark:text-white sm:text-3xl">
                            Orders Management
                        </h1>

                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Manage and track all customer orders
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-violet-100 bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300">
                    <FiCalendar size={17} />
                    <span>{orders.length} Total Orders</span>
                </div>
            </motion.div>

            {/* Statistics */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                        <motion.div
                            key={stat.title}
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                        {stat.title}
                                    </p>

                                    <h2 className="mt-2 text-3xl font-extrabold text-gray-800 dark:text-white">
                                        {stat.value}
                                    </h2>
                                </div>

                                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-lg ${stat.shadow}`}>
                                    <Icon size={25} />
                                </div>
                            </div>

                            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-slate-700">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{
                                        width: orders.length > 0
                                            ? `${(stat.value / orders.length) * 100}%`
                                            : "0%",
                                    }}
                                    transition={{ duration: 0.8 }}
                                    className={`h-full rounded-full bg-gradient-to-r ${stat.color}`}
                                />
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Orders Table */}
            <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800"
            >
                <div className="flex flex-col justify-between gap-2 border-b border-gray-100 p-5 dark:border-slate-700 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-lg font-bold text-gray-800 dark:text-white">
                            All Orders
                        </h2>

                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            View and manage customer orders
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <FiPackage size={18} />
                        {orders.length} Orders Found
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] text-left">
                        <thead>
                            <tr className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500 dark:bg-slate-700/60 dark:text-gray-300">
                                <th className="px-5 py-4">Order ID</th>
                                <th className="px-5 py-4">Customer</th>
                                <th className="px-5 py-4">Date</th>
                                <th className="px-5 py-4">Items</th>
                                <th className="px-5 py-4">Total</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4 text-center">Actions</th>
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
                                        <td className="px-5 py-5">
                                            <span className="font-bold text-violet-600 dark:text-violet-400">
                                                #{order.id}
                                            </span>
                                        </td>

                                        <td className="px-5 py-5">
                                            <p className="font-semibold text-gray-800 dark:text-white">
                                                {order.customer}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                                {order.email}
                                            </p>
                                        </td>

                                        <td className="px-5 py-5 text-sm text-gray-600 dark:text-gray-300">
                                            {order.date}
                                        </td>

                                        <td className="px-5 py-5">
                                            <span className="inline-flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 dark:bg-slate-700 dark:text-gray-200">
                                                <FiPackage size={15} />

                                                {order.items.reduce(
                                                    (sum, item) =>
                                                        sum + item.quantity,
                                                    0
                                                )} Items
                                            </span>
                                        </td>

                                        <td className="px-5 py-5">
                                            <div className="flex items-center gap-1 font-bold text-gray-800 dark:text-white">
                                                <FiDollarSign className="text-emerald-500" size={17} />
                                                {order.total}
                                            </div>
                                        </td>

                                        <td className="px-5 py-5">
                                            <div className="flex flex-col items-start gap-2">
                                                <span className={`rounded-full px-3 py-1 text-xs font-bold ${getStatusStyle(order.status)}`}>
                                                    {order.status}
                                                </span>

                                                <select
                                                    value={order.status}
                                                    onChange={(e) =>
                                                        handleStatusChange(
                                                            order.id,
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-32 rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs outline-none transition focus:border-violet-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                                                >
                                                    <option value="Pending">Pending</option>
                                                    <option value="Processing">Processing</option>
                                                    <option value="Delivered">Delivered</option>
                                                </select>
                                            </div>
                                        </td>

                                        {/* Actions */}
                                        <td className="px-5 py-5">
                                            <div className="flex items-center justify-center gap-2">

                                                {/* View Details */}
                                                <button
                                                    onClick={() =>
                                                        setSelectedOrderId(order.id)
                                                    }
                                                    title="View Details"
                                                    className="inline-flex items-center justify-center rounded-xl bg-violet-50 p-2.5 text-violet-600 transition hover:bg-violet-100 hover:shadow-sm dark:bg-violet-500/10 dark:text-violet-400 dark:hover:bg-violet-500/20"
                                                >
                                                    <FiEye size={17} />
                                                </button>

                                                {/* Delete */}
                                                <button
                                                    onClick={() => confirmDelete(order)}
                                                    title="Delete Order"
                                                    className="inline-flex items-center justify-center rounded-xl bg-red-50 p-2.5 text-red-600 transition hover:bg-red-100 hover:shadow-sm dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
                                                >
                                                    <FiTrash2 size={17} />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>

                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="px-5 py-16 text-center">
                                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                                            <FiShoppingBag size={30} />
                                        </div>

                                        <h3 className="mt-4 font-bold text-gray-800 dark:text-white">
                                            No Orders Found
                                        </h3>

                                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                            There are currently no orders to display.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            {/* Order Details Modal */}
            <AnimatePresence>
                {selectedOrder && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedOrderId(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.85, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.85, opacity: 0, y: 30 }}
                            transition={{ duration: 0.25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gray-100 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-800 sm:p-7"
                        >
                            {/* Modal Header */}
                            <div className="mb-6 flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-extrabold text-gray-800 dark:text-white">
                                        Order Details
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                        Order #{selectedOrder.id}
                                    </p>
                                </div>

                                <button
                                    onClick={() => setSelectedOrderId(null)}
                                    className="rounded-xl bg-gray-100 p-2.5 text-gray-600 transition hover:bg-gray-200 dark:bg-slate-700 dark:text-gray-300 dark:hover:bg-slate-600"
                                >
                                    <FiX size={20} />
                                </button>
                            </div>

                            {/* Customer Information */}
                            <div className="mb-6 rounded-2xl bg-gray-50 p-5 dark:bg-slate-700/50">
                                <h3 className="mb-4 font-bold text-gray-800 dark:text-white">
                                    Customer Information
                                </h3>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-xl bg-violet-100 p-3 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                                            <FiUser size={19} />
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                                Customer
                                            </p>

                                            <p className="font-semibold text-gray-800 dark:text-white">
                                                {selectedOrder.customer}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="rounded-xl bg-sky-100 p-3 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400">
                                            <FiMail size={19} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                                Email
                                            </p>

                                            <p className="break-all font-semibold text-gray-800 dark:text-white">
                                                {selectedOrder.email}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Order Information */}
                            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                                <div className="rounded-xl border border-gray-100 p-4 dark:border-slate-700">
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        Order Date
                                    </p>

                                    <p className="mt-2 font-bold text-gray-800 dark:text-white">
                                        {selectedOrder.date}
                                    </p>
                                </div>

                                <div className="rounded-xl border border-gray-100 p-4 dark:border-slate-700">
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        Order Status
                                    </p>

                                    <span className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-bold ${getStatusStyle(selectedOrder.status)}`}>
                                        {selectedOrder.status}
                                    </span>
                                </div>

                                <div className="rounded-xl border border-gray-100 p-4 dark:border-slate-700">
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        Total Items
                                    </p>

                                    <p className="mt-2 font-bold text-gray-800 dark:text-white">
                                        {selectedOrder.items.reduce(
                                            (sum, item) =>
                                                sum + item.quantity,
                                            0
                                        )}
                                    </p>
                                </div>
                            </div>

                            {/* Products */}
                            <div>
                                <h3 className="mb-4 font-bold text-gray-800 dark:text-white">
                                    Ordered Products
                                </h3>

                                <div className="overflow-hidden rounded-2xl border border-gray-100 dark:border-slate-700">
                                    <div className="grid grid-cols-4 gap-2 bg-gray-50 px-4 py-3 text-xs font-bold text-gray-500 dark:bg-slate-700 dark:text-gray-300">
                                        <span className="col-span-2">Product</span>
                                        <span className="text-center">Quantity</span>
                                        <span className="text-right">Price</span>
                                    </div>

                                    {selectedOrder.items.map((item, index) => (
                                        <div
                                            key={index}
                                            className="grid grid-cols-4 items-center gap-2 border-t border-gray-100 px-4 py-4 text-sm dark:border-slate-700"
                                        >
                                            <span className="col-span-2 font-semibold text-gray-800 dark:text-white">
                                                {item.name}
                                            </span>

                                            <span className="text-center text-gray-600 dark:text-gray-300">
                                                {item.quantity}
                                            </span>

                                            <span className="text-right font-bold text-gray-800 dark:text-white">
                                                ${item.price}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Total */}
                            <div className="mt-5 flex items-center justify-between rounded-2xl bg-violet-50 p-5 dark:bg-violet-500/10">
                                <span className="font-bold text-gray-700 dark:text-gray-200">
                                    Total Amount
                                </span>

                                <span className="text-2xl font-extrabold text-violet-600 dark:text-violet-400">
                                    ${selectedOrder.total}
                                </span>
                            </div>

                            <button
                                onClick={() => setSelectedOrderId(null)}
                                className="mt-6 w-full rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 py-3 font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5"
                            >
                                Close Details
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Delete Confirmation Modal */}
            <AnimatePresence>
                {showDeleteModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={cancelDelete}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 30 }}
                            transition={{ duration: 0.25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-7 shadow-2xl dark:border-slate-700 dark:bg-slate-800"
                        >
                            <div className="mb-5 flex justify-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400">
                                    <FiAlertTriangle size={32} />
                                </div>
                            </div>

                            <h2 className="mb-2 text-center text-xl font-extrabold text-gray-800 dark:text-white">
                                Delete Order?
                            </h2>

                            <p className="mb-7 text-center text-sm leading-6 text-gray-500 dark:text-gray-300">
                                Are you sure you want to delete order{" "}
                                <span className="font-bold text-red-500">
                                    #{orderToDelete?.id}
                                </span>
                                ? This action cannot be undone.
                            </p>

                            <div className="flex justify-center gap-3">
                                <button
                                    onClick={cancelDelete}
                                    className="rounded-xl bg-gray-100 px-6 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-200 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleDelete}
                                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-500/20 transition hover:-translate-y-0.5"
                                >
                                    <FiTrash2 size={16} />
                                    Delete Order
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default Orders;
