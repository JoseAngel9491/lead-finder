// components/SearchForm.tsx
"use client";

import { useState } from "react";

type Props = {
  onSearch: (query: string, location: string) => void;
  loading: boolean;
};

export default function SearchForm({ onSearch, loading }: Props) {
  const [query, setQuery] = useState("Barbershops");
  const [location, setLocation] = useState("Houston, Texas");

  return (
    <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Find Clients</h2>

      <label className="block text-sm font-medium mb-1">What business?</label>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Barbershops, Dentists, Gyms..."
        className="w-full border rounded-lg p-3 mb-4"
      />

      <label className="block text-sm font-medium mb-1">Where?</label>
      <input
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="Houston, Texas"
        className="w-full border rounded-lg p-3 mb-4"
      />

      <button
        onClick={() => onSearch(query, location)}
        disabled={loading}
        className="w-full bg-black text-white p-3 rounded-lg font-bold hover:bg-gray-800 disabled:opacity-50"
      >
        {loading ? "Searching..." : "Search Leads →"}
      </button>
    </div>
  );
}