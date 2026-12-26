
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  FiUsers,
  FiUserCheck,
  FiUserX,
  FiEye,
  FiTrash2,
  FiSearch,
  FiX,
  FiMail,
  FiPhone,
  FiCalendar,
  FiShoppingBag,
  FiAlertTriangle,
} from "react-icons/fi";

// Sample Users
const initialUsers = [
  {
    id: 1,
    name: "Ahmad Khan",
    email: "ahmad@example.com",
    phone: "+93 700 123 456",
    joined: "2026-01-15",
    orders: 5,
    status: "Active",
  },
  {
    id: 2,
    name: "Sara Ahmad",
    email: "sara@example.com",
    phone: "+93 701 234 567",
    joined: "2026-02-10",
    orders: 3,
    status: "Active",
  },
  {
    id: 3,
    name: "Mohammad Ali",
    email: "mohammad@example.com",
    phone: "+93 702 345 678",
    joined: "2026-03-05",
    orders: 0,
    status: "Inactive",
  },
  {
    id: 4,
    name: "Fatima Noor",
    email: "fatima@example.com",
    phone: "+93 703 456 789",
    joined: "2026-04-20",
    orders: 8,
    status: "Active",
  },
];

function Users() {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("shopsy-users");

    if (savedUsers) {
      try {
        return JSON.parse(savedUsers);
      } catch {
        return initialUsers;
      }
    }

    return initialUsers;
  });

  const [search, setSearch] = useState("");
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    localStorage.setItem("shopsy-users", JSON.stringify(users));
  }, [users]);

  const selectedUser = users.find(
    (user) => user.id === selectedUserId
  );

  const activeUsers = users.filter(
    (user) => user.status === "Active"
  ).length;

  const inactiveUsers = users.filter(
    (user) => user.status === "Inactive"
  ).length;

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function toggleStatus(userId) {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId
          ? {
              ...user,
              status:
                user.status === "Active" ? "Inactive" : "Active",
            }
          : user
      )
    );
  }

  function handleDelete() {
    if (!userToDelete) return;

    setUsers((prev) =>
      prev.filter((user) => user.id !== userToDelete.id)
    );

    if (selectedUserId === userToDelete.id) {
      setSelectedUserId(null);
    }

    setUserToDelete(null);
  }

  const stats = [
    {
      title: "Total Users",
      value: users.length,
      icon: FiUsers,
      color: "from-violet-500 to-purple-600",
      shadow: "shadow-violet-500/20",
    },
    {
      title: "Active Users",
      value: activeUsers,
      icon: FiUserCheck,
      color: "from-emerald-500 to-green-600",
      shadow: "shadow-green-500/20",
    },
    {
      title: "Inactive Users",
      value: inactiveUsers,
      icon: FiUserX,
      color: "from-orange-400 to-amber-500",
      shadow: "shadow-orange-500/20",
    },
  ];

  function statusStyle(status) {
    return status === "Active"
      ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
      : "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400";
  }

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
            <FiUsers size={23} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-gray-800 dark:text-white sm:text-3xl">
              Users Management
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Manage and monitor your customers
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-violet-100 bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300">
          <FiUsers size={17} />
          {users.length} Total Users
        </div>
      </motion.div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800"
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
                    width: users.length
                      ? `${(stat.value / users.length) * 100}%`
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

      {/* Users Table */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 dark:border-slate-700 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-800 dark:text-white">
              All Users
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              View and manage registered users
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-700 outline-none transition focus:border-violet-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500 dark:bg-slate-700/60 dark:text-gray-300">
                <th className="px-5 py-4">User</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Joined</th>
                <th className="px-5 py-4">Orders</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              <AnimatePresence mode="popLayout">
                {filteredUsers.map((user) => (
                  <motion.tr
                    key={user.id}
                    layout
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 30 }}
                    className="border-b border-gray-100 transition hover:bg-violet-50/50 dark:border-slate-700 dark:hover:bg-slate-700/40"
                  >
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 font-bold text-white">
                          {user.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <p className="font-semibold text-gray-800 dark:text-white">
                            {user.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-5 text-sm text-gray-600 dark:text-gray-300">
                      {user.phone}
                    </td>

                    <td className="px-5 py-5 text-sm text-gray-600 dark:text-gray-300">
                      {user.joined}
                    </td>

                    <td className="px-5 py-5">
                      <span className="inline-flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-700 dark:bg-slate-700 dark:text-gray-200">
                        <FiShoppingBag size={15} />
                        {user.orders}
                      </span>
                    </td>

                    <td className="px-5 py-5">
                      <button
                        onClick={() => toggleStatus(user.id)}
                        title="Change user status"
                        className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${statusStyle(user.status)}`}
                      >
                        {user.status}
                      </button>
                    </td>

                    <td className="px-5 py-5">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => setSelectedUserId(user.id)}
                          title="View Details"
                          className="rounded-xl bg-violet-50 p-2.5 text-violet-600 transition hover:bg-violet-100 dark:bg-violet-500/10 dark:text-violet-400"
                        >
                          <FiEye size={17} />
                        </button>

                        <button
                          onClick={() => setUserToDelete(user)}
                          title="Delete User"
                          className="rounded-xl bg-red-50 p-2.5 text-red-600 transition hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400"
                        >
                          <FiTrash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-5 py-16 text-center">
                    <FiUsers className="mx-auto text-gray-400" size={35} />
                    <h3 className="mt-3 font-bold text-gray-800 dark:text-white">
                      No Users Found
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      Try another search term.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* User Details Modal */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedUserId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 25 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-800"
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-gray-800 dark:text-white">
                    User Details
                  </h2>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    User #{selectedUser.id}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedUserId(null)}
                  className="rounded-xl bg-gray-100 p-2.5 text-gray-600 dark:bg-slate-700 dark:text-white"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="mb-6 flex flex-col items-center rounded-2xl bg-violet-50 p-6 dark:bg-violet-500/10">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 text-3xl font-extrabold text-white">
                  {selectedUser.name.charAt(0).toUpperCase()}
                </div>

                <h3 className="mt-3 text-xl font-bold text-gray-800 dark:text-white">
                  {selectedUser.name}
                </h3>

                <span className={`mt-2 rounded-full px-3 py-1 text-xs font-bold ${statusStyle(selectedUser.status)}`}>
                  {selectedUser.status}
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <FiMail className="text-violet-500" size={19} />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                    <p className="break-all font-semibold text-gray-800 dark:text-white">
                      {selectedUser.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FiPhone className="text-violet-500" size={19} />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
                    <p className="font-semibold text-gray-800 dark:text-white">
                      {selectedUser.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FiCalendar className="text-violet-500" size={19} />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Joined Date</p>
                    <p className="font-semibold text-gray-800 dark:text-white">
                      {selectedUser.joined}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FiShoppingBag className="text-violet-500" size={19} />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Total Orders</p>
                    <p className="font-semibold text-gray-800 dark:text-white">
                      {selectedUser.orders}
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedUserId(null)}
                className="mt-7 w-full rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 py-3 font-bold text-white transition hover:-translate-y-0.5"
              >
                Close Details
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {userToDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setUserToDelete(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl dark:bg-slate-800"
            >
              <div className="mb-5 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400">
                  <FiAlertTriangle size={32} />
                </div>
              </div>

              <h2 className="mb-2 text-center text-xl font-extrabold text-gray-800 dark:text-white">
                Delete User?
              </h2>

              <p className="mb-7 text-center text-sm text-gray-500 dark:text-gray-300">
                Are you sure you want to delete{" "}
                <span className="font-bold text-red-500">
                  {userToDelete.name}
                </span>
                ? This action cannot be undone.
              </p>

              <div className="flex justify-center gap-3">
                <button
                  onClick={() => setUserToDelete(null)}
                  className="rounded-xl bg-gray-100 px-6 py-3 text-sm font-bold text-gray-700 dark:bg-slate-700 dark:text-white"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDelete}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 px-6 py-3 text-sm font-bold text-white"
                >
                  <FiTrash2 size={16} />
                  Delete User
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default Users;
