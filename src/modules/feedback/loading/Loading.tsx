export default function Loading() {
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-zinc-700/50">
      <div className="h-16 w-16 animate-spin rounded-full border-4 border-zinc-300 border-t-indigo-600" />
    </div>
  );
}
