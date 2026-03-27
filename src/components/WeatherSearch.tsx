"use client";

import { FormEvent, useState } from "react";

interface WeatherSearchProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

export default function WeatherSearch({
  onSearch,
  isLoading,
}: WeatherSearchProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onSearch(trimmed);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Şehir adı girin..."
        aria-label="Şehir ara"
        className="min-w-0 flex-1 rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 text-white placeholder-white/50 outline-none backdrop-blur-sm transition focus:border-white/40 focus:bg-white/15 focus:ring-4 focus:ring-white/10"
      />
      <button
        type="submit"
        disabled={isLoading}
        className="rounded-2xl bg-white/20 px-6 py-3.5 font-semibold text-white backdrop-blur-sm transition hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? "Arıyor..." : "Ara"}
      </button>
    </form>
  );
}
