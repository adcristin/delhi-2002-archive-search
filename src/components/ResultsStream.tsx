import type { VoterRecord } from "../types/voter";
import ResultCard from "./ResultCard";
import ResultSkeleton from "./ResultSkeleton";

interface Props {
  loading: boolean;
  results: VoterRecord[];
  hasSearched: boolean;
  queryName: string;
  error: string | null;
}

export default function ResultsStream({ loading, results, hasSearched, queryName, error }: Props) {
  if (loading) {
    return (
      <div className="flex flex-col gap-3 mt-6">
        {[0, 1, 2].map((i) => (
          <ResultSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-6 rounded-sm border border-ledger-seal/30 bg-ledger-seal/10 px-4 py-3 text-sm text-ledger-seal font-mono">
        {error}
      </div>
    );
  }

  if (!hasSearched) return null;

  if (results.length === 0) {
    return (
      <div className="mt-6 text-center py-10 text-ledger-faint">
        <p className="font-display text-lg text-ledger-paper/80">No entries found</p>
        <p className="text-sm font-mono mt-1">Try relaxing a filter, or check phonetic auto-fix is on.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 mt-6">
      <p className="text-xs font-mono text-ledger-faint uppercase tracking-wide">
        {results.length} {results.length === 1 ? "entry" : "entries"} found
      </p>
      {results.map((r) => (
        <ResultCard key={r.id} record={r} queryName={queryName} />
      ))}
    </div>
  );
}
