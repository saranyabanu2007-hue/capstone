import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute() {
  const { auth } = useAuth();
  return auth?.token ? <Outlet /> : <Navigate to="/login" replace />;
}
