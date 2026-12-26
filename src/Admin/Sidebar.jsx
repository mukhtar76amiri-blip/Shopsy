
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaBox,
  FaShoppingBag,
  FaUsers,
  FaChartLine,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const menuItems = [
  { name: "Dashboard", path: "/admin", icon: FaHome },
  { name: "Products", path: "/admin/products", icon: FaBox },
  { name: "Orders", path: "/admin/orders", icon: FaShoppingBag },
  { name: "Users", path: "/admin/users", icon: FaUsers },
  { name: "Analytics", path: "/admin/analytics", icon: FaChartLine },
];

function Sidebar({ onClose, handleAdminLogout }) {
  const navigate = useNavigate();

  function handleLogout() {
    handleAdminLogout();
    navigate("/admin-login", { replace: true });
  }

  return (
    <aside className="flex h-screen w-64 min-w-64 shrink-0 flex-col overflow-hidden border-r border-purple-100 bg-white p-5 dark:border-gray-700 dark:bg-[#1E293B]">

      {/* Logo */}
      <div className="mb-10 flex shrink-0 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6D28D9] to-[#A855F7] text-xl font-bold text-white">
          S
        </div>

        <div>
          <h1 className="text-xl font-extrabold text-gray-900 dark:text-white">
            Shopsy
          </h1>
          <p className="text-xs text-purple-500">Admin Panel</p>
        </div>
      </div>

      {/* Menu */}
      <p className="mb-4 shrink-0 text-xs font-bold uppercase tracking-widest text-gray-400">
        Main Menu
      </p>

      <nav className="min-h-0 flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-gradient-to-r from-[#6D28D9] to-[#A855F7] text-white shadow-lg shadow-purple-500/20"
                    : "text-gray-500 hover:bg-purple-50 hover:text-purple-700 dark:text-gray-300 dark:hover:bg-gray-700"
                }`
              }
            >
              <Icon size={17} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Menu */}
      <div className="shrink-0 space-y-2 border-t border-gray-100 pt-5 dark:border-gray-700">

        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-500 transition hover:bg-purple-50 hover:text-purple-700 dark:text-gray-300 dark:hover:bg-gray-700"
        >
          <FaCog size={17} />
          Settings
        </button>

        {/* Logout Admin */}
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          <FaSignOutAlt size={17} />
          Logout Admin
        </button>

        {/* Back to Store */}
        <NavLink
          to="/"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-500 transition hover:bg-purple-50 hover:text-purple-700 dark:text-gray-300 dark:hover:bg-gray-700"
        >
          <FaHome size={17} />
          Back to Store
        </NavLink>

      </div>
    </aside>
  );
}

export default Sidebar;
