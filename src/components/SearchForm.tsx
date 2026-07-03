import { useState } from "react";
import { CONSTITUENCIES_2002 } from "../types/voter";
import type { HouseholdSearchParams, NameSearchParams } from "../types/voter";

type Tab = "name" | "household";

interface Props {
  onSearchByName: (params: NameSearchParams) => void;
  onSearchByHousehold: (params: HouseholdSearchParams) => void;
  loading: boolean;
}

export default function SearchForm({ onSearchByName, onSearchByHousehold, loading }: Props) {
  const [tab, setTab] = useState<Tab>("name");

  // Tab A state
  const [name, setName] = useState("");
  const [relativeName, setRelativeName] = useState("");
  const [constituencyA, setConstituencyA] = useState("");
  const [fuzzy, setFuzzy] = useState(true);

  // Tab B state
  const [houseNo, setHouseNo] = useState("");
  const [constituencyB, setConstituencyB] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (tab === "name") {
      onSearchByName({ name, relativeName, constituency: constituencyA, fuzzy });
    } else {
      onSearchByHousehold({ houseNo, constituency: constituencyB });
    }
  }

  return (
    <div className="ledger-card rounded-sm pl-6 pr-5 py-6 sm:pl-7 sm:pr-6">
      <div className="flex gap-1 mb-6 border-b border-ledger-line" role="tablist">
        <TabButton active={tab === "name"} onClick={() => setTab("name")} label="Search by Name" />
        <TabButton active={tab === "household"} onClick={() => setTab("household")} label="Search by Household" />
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {tab === "name" ? (
          <>
            <Field label="Elector Name">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Abhishek Sharma"
                className="input"
              />
            </Field>
            <Field label="Relative / Father Name">
              <input
                value={relativeName}
                onChange={(e) => setRelativeName(e.target.value)}
                placeholder="e.g. Vinod Sharma"
                className="input"
              />
            </Field>
            <Field label="2002 Assembly Constituency">
              <select
                value={constituencyA}
                onChange={(e) => setConstituencyA(e.target.value)}
                className="input"
              >
                <option value="">Any constituency</option>
                {CONSTITUENCIES_2002.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>

            <label className="flex items-center gap-3 pt-1 select-none cursor-pointer">
              <span
                onClick={() => setFuzzy((f) => !f)}
                role="switch"
                aria-checked={fuzzy}
                className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${
                  fuzzy ? "bg-ledger-stamp" : "bg-ledger-line"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 mt-0.5 rounded-full bg-ledger-paper transition-transform ${
                    fuzzy ? "translate-x-5" : "translate-x-0.5"
                  }`}
                />
              </span>
              <span className="text-sm text-ledger-paper/90">
                Enable Smart Phonetic Auto-Fix
                <span className="block text-xs text-ledger-faint font-mono">
                  matches typos &amp; spelling variants
                </span>
              </span>
            </label>
          </>
        ) : (
          <>
            <Field label="House Number">
              <input
                value={houseNo}
                onChange={(e) => setHouseNo(e.target.value)}
                placeholder="e.g. 12-A"
                className="input"
              />
            </Field>
            <Field label="2002 Assembly Constituency">
              <select
                value={constituencyB}
                onChange={(e) => setConstituencyB(e.target.value)}
                className="input"
              >
                <option value="">Any constituency</option>
                {CONSTITUENCIES_2002.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
            <p className="text-xs text-ledger-faint font-mono">
              Name is optional on this tab — search purely by address.
            </p>
          </>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 rounded-sm bg-ledger-stamp text-ledger-ink font-semibold py-2.5 hover:bg-ledger-stamp/90 active:bg-ledger-stamp/80 transition-colors disabled:opacity-50"
        >
          {loading ? "Searching…" : "Search Archive"}
        </button>
      </form>
    </div>
  );
}

function TabButton({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`px-3 pb-3 text-sm font-medium border-b-2 -mb-px transition-colors ${
        active
          ? "border-ledger-stamp text-ledger-paper"
          : "border-transparent text-ledger-faint hover:text-ledger-paper/80"
      }`}
    >
      {label}
    </button>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-mono uppercase tracking-wide text-ledger-brass/80">{label}</span>
      {children}
    </label>
  );
}
