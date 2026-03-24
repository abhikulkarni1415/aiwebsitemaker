import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminRoute({ children }) {
  const { loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <main className="screen-center">
        <p>Checking admin permissions...</p>
      </main>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}

export default AdminRoute;
