import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
 let user = null;

try {
  const storedUser = localStorage.getItem("user");
  user = storedUser && storedUser !== "undefined"
    ? JSON.parse(storedUser)
    : null;
} catch (err) {
  user = null;
}
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;