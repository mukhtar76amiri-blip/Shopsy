
import { Navigate } from "react-router-dom";

function AdminProtectedRoutes({ children, isAdminLogin }) {
  if (!isAdminLogin) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}

export default AdminProtectedRoutes;
