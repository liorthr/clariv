export default function Spinner({ label = "Chargement…" }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-slate-500">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-200 border-t-brand-700" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
