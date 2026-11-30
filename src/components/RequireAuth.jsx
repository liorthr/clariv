import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth.jsx";
import Spinner from "./Spinner.jsx";

export default function RequireAuth({ children, admin = false }) {
  const { user, profile, loading } = useAuth();
  const location = useLocation();
  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/connexion" replace state={{ from: location.pathname }} />;
  if (admin) {
    if (!profile) return <Spinner />;
    if (!profile.is_admin) return <Navigate to="/" replace />;
  }
  return children;
}
