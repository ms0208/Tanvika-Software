export default function ServiceApiStatus({ error }) {
  if (!error) return null;

  return (
    <p role="status" className="mt-4 text-xs text-slate-500">
      Live service content is unavailable; showing the existing page content.
    </p>
  );
}
