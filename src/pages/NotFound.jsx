import { Link } from "react-router-dom";

export default function NotFound({ inline = false }) {
  const body = (
    <div className="mx-auto max-w-md text-center">
      <p className="text-6xl font-light text-text-faint">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page introuvable</h1>
      <p className="mt-2 text-text-muted">Cette page n'existe pas ou a été déplacée.</p>
      <Link to="/" className="btn-primary mt-6">Retour à l'accueil</Link>
    </div>
  );
  if (inline) return <div className="py-16">{body}</div>;
  return <div className="flex min-h-screen items-center justify-center bg-paper-100 p-6">{body}</div>;
}
