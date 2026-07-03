import { useState } from "react";
import TopNav from "./components/TopNav";
import SearchForm from "./components/SearchForm";
import ResultsStream from "./components/ResultsStream";
import { supabase } from "./lib/supabase";
import type { HouseholdSearchParams, NameSearchParams, VoterRecord } from "./types/voter";

export default function App() {
  const [results, setResults] = useState<VoterRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [queryName, setQueryName] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function runSearch(rpcArgs: Record<string, unknown>, nameForHighlight: string) {
    setLoading(true);
    setError(null);
    setQueryName(nameForHighlight);
    try {
      const { data, error: rpcError } = await supabase.rpc("fuzzy_search_voters", rpcArgs);
      if (rpcError) throw rpcError;
      setResults((data ?? []) as VoterRecord[]);
    } catch (err) {
      setResults([]);
      setError(
        err instanceof Error
          ? `Search failed: ${err.message}`
          : "Search failed. Check your Supabase connection and try again."
      );
    } finally {
      setLoading(false);
      setHasSearched(true);
    }
  }

  function handleSearchByName(params: NameSearchParams) {
    runSearch(
      {
        p_name: params.name || null,
        p_relative_name: params.relativeName || null,
        p_house_no: null,
        p_constituency: params.constituency || null,
        p_fuzzy: params.fuzzy,
        p_limit: 50,
      },
      params.name
    );
  }

  function handleSearchByHousehold(params: HouseholdSearchParams) {
    runSearch(
      {
        p_name: null,
        p_relative_name: null,
        p_house_no: params.houseNo || null,
        p_constituency: params.constituency || null,
        p_fuzzy: true,
        p_limit: 50,
      },
      ""
    );
  }

  return (
    <div className="min-h-screen bg-ledger-ink bg-grain">
      <TopNav />
      <main className="max-w-2xl mx-auto px-4 sm:px-5 pt-24 pb-16">
        <div className="mb-8">
          <h1 className="font-display text-2xl sm:text-3xl text-ledger-paper leading-tight">
            Search the 2002 electoral archive
          </h1>
          <p className="text-sm text-ledger-faint mt-2 font-mono">
            Typo-tolerant, phonetic-aware search across legacy Delhi rolls.
          </p>
        </div>

        <SearchForm
          onSearchByName={handleSearchByName}
          onSearchByHousehold={handleSearchByHousehold}
          loading={loading}
        />

        <ResultsStream
          loading={loading}
          results={results}
          hasSearched={hasSearched}
          queryName={queryName}
          error={error}
        />
      </main>
    </div>
  );
}
