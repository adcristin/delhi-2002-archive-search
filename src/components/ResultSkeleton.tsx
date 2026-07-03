export default function ResultSkeleton() {
  return (
    <div className="ledger-card rounded-sm pl-5 pr-4 py-4 flex flex-col gap-3 animate-pulse">
      <div className="h-4 w-2/3 bg-ledger-line rounded" />
      <div className="grid grid-cols-2 gap-3">
        <div className="h-3 w-3/4 bg-ledger-line rounded" />
        <div className="h-3 w-1/2 bg-ledger-line rounded" />
        <div className="h-3 w-2/3 bg-ledger-line rounded" />
        <div className="h-3 w-1/3 bg-ledger-line rounded" />
      </div>
      <div className="h-3 w-1/2 bg-ledger-line rounded mt-1" />
    </div>
  );
}
