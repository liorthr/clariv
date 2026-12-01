export default function Spinner({ label = "Chargement…" }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-text-muted" role="status">
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-paper-300 border-t-lamp-500" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
