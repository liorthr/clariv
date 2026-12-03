import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth.jsx";
import Spinner from "./Spinner.jsx";

// paid : la page n'est accessible qu'avec un abonnement actif (ou en tant qu'admin)
export default function RequireAuth({ children, admin = false, paid = true }) {
  const { user, profile, loading } = useAuth();
  const location = useLocation();
  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/connexion" replace state={{ from: location.pathname }} />;
  if (admin || paid) {
    if (!profile) return <Spinner />;
    if (admin && !profile.is_admin) return <Navigate to="/" replace />;
    if (paid && !profile.has_access) return <Navigate to="/abonnement" replace />;
  }
  return children;
}
