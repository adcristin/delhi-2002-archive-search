import type { VoterRecord } from "../types/voter";
import HighlightedName from "./HighlightedName";

interface Props {
  record: VoterRecord;
  queryName: string;
}

export default function ResultCard({ record, queryName }: Props) {
  const isVariant = record.match_type === "phonetic" || record.match_type === "fuzzy";

  return (
    <div className="ledger-card rounded-sm pl-5 pr-4 py-4 flex flex-col gap-2">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg text-ledger-paper leading-snug">
          <HighlightedName name={record.elector_name} query={queryName} />
        </h3>
        {isVariant && (
          <span className="shrink-0 rounded-full bg-ledger-seal/15 text-ledger-seal text-[11px] font-mono uppercase tracking-wide px-2.5 py-1 border border-ledger-seal/30">
            Spelling Variant Match
          </span>
        )}
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm font-mono text-ledger-faint">
        <div>
          <dt className="inline text-ledger-brass/80">Relative: </dt>
          <dd className="inline text-ledger-paper/90">{record.relative_name ?? "—"}</dd>
        </div>
        <div>
          <dt className="inline text-ledger-brass/80">Age: </dt>
          <dd className="inline text-ledger-paper/90">{record.age ?? "—"}</dd>
        </div>
        <div>
          <dt className="inline text-ledger-brass/80">House No: </dt>
          <dd className="inline text-ledger-paper/90">{record.house_no ?? "—"}</dd>
        </div>
        <div>
          <dt className="inline text-ledger-brass/80">Booth No: </dt>
          <dd className="inline text-ledger-paper/90">{record.polling_part_no ?? "—"}</dd>
        </div>
      </dl>

      <p className="text-xs text-ledger-faint pt-1 border-t border-ledger-line mt-1">
        {record.assembly_constituency_2002}
        {record.locality ? ` · ${record.locality}` : ""}
      </p>
    </div>
  );
}
