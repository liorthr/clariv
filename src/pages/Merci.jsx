import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Logo from "../components/Logo.jsx";

// Page de retour après paiement (à utiliser comme URL de succès dans Stripe)
export default function Merci() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-5 py-10">
      <Logo size="lg" />
      <div className="card mt-8 w-full max-w-md p-8 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
        <h1 className="mt-4 text-2xl font-bold">Merci pour votre inscription !</h1>
        <p className="mt-2 text-slate-600">Votre paiement a bien été confirmé. Vous pouvez dès maintenant accéder à votre formation.</p>
        <Link to="/" className="btn-primary btn-lg mt-8 w-full">Accéder à la plateforme</Link>
      </div>
    </div>
  );
}
