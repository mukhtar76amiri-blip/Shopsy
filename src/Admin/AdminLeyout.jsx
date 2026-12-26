
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function AdminLayout({ handleAdminLogout }) {
  return (
    <div className="flex min-h-screen w-full max-w-full overflow-x-hidden bg-[#F8F9FF] dark:bg-[#080D1B]">

      {/* Sidebar */}
      <div className="hidden h-screen w-64 min-w-64 shrink-0 lg:block">
        <Sidebar
          handleAdminLogout={handleAdminLogout}
        />
      </div>

      {/* Main Content */}
      <main className="min-w-0 flex-1 overflow-x-hidden p-3 sm:p-5 lg:p-6">
        <Outlet />
      </main>

    </div>
  );
}

export default AdminLayout;
