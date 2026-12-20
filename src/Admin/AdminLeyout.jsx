
import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";


function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-[#F8F9FF] dark:bg-[#080D1B]">

      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar/>
      </div>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-6 sm:p-8">
        <Outlet />
      </main>

    </div>
  );
}

export default AdminLayout;
