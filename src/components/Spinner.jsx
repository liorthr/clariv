export default function Spinner({ label = "Chargement…" }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-ink-muted" role="status">
      <div className="h-7 w-7 animate-spin rounded-full border-[3px] border-line border-t-brand-600" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
