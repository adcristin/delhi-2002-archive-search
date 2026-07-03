export default function TopNav() {
  return (
    <header className="fixed top-0 inset-x-0 z-10 backdrop-blur bg-ledger-ink/70 border-b border-ledger-line">
      <div className="max-w-2xl mx-auto px-5 py-3.5 flex items-center justify-between">
        <span className="font-display text-sm sm:text-base tracking-wide text-ledger-paper">
          Delhi <span className="text-ledger-brass">2002</span> Archive
        </span>
        <span className="text-[11px] font-mono text-ledger-faint uppercase tracking-wider hidden sm:inline">
          Fuzzy Electoral Roll Search
        </span>
      </div>
    </header>
  );
}
