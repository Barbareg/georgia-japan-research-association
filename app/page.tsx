"use client";

import { useState } from "react";
import {
  LANGS,
  ASSOCIATION_NAME,
  translations,
  type Lang,
} from "@/lib/translations";

type Section = "home" | "articles" | "about" | "students" | "contact";

interface PaperItem {
  id?: string;
  title: string;
  authors: string;
  year: string | number;
  link?: string;
}

export default function Page() {
  const [lang, setLang] = useState<Lang>("en");
  const [section, setSection] = useState<Section>("home");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PaperItem[]>([]);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const [summary, setSummary] = useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const t = translations[lang];

  const navItems: { id: Section; label: string }[] = [
    { id: "home", label: t.nav.home },
    { id: "articles", label: t.nav.articles },
    { id: "about", label: t.nav.about },
    { id: "students", label: t.nav.students },
    { id: "contact", label: t.nav.contact },
  ];

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchError(null);
    setSummary(null);
    setSummaryError(null);
    setHasSearched(true);

    if (!trimmed || trimmed.length < 2) {
      setSearchError("ჩაწერეთ მინიმუმ 2 სიმბოლო.");
      setResults([]);
      return;
    }

    setLoadingSearch(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
      const data = await res.json();

      if (!res.ok) {
        setSearchError(data.error || "შეცდომა ძიებისას");
        setResults([]);
        return;
      }

      setResults(Array.isArray(data.results) ? data.results : []);
    } catch {
      setSearchError("კავშირის შეცდომა.");
      setResults([]);
    } finally {
      setLoadingSearch(false);
    }
  };

  const handleSummarize = async () => {
    if (results.length === 0) return;
    setSummaryError(null);
    setLoadingSummary(true);

    const formattedText = results
      .slice(0, 10)
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.title} (${item.authors}, ${item.year})`
      )
      .join("\n");

    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: query.trim(),
          text: formattedText,
          lang,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setSummaryError(data.error || "AI შეჯამების შეცდომა.");
        return;
      }

      setSummary(data.summary || "");
    } catch {
      setSummaryError("AI სერვერთან დაკავშირების შეცდომა.");
    } finally {
      setLoadingSummary(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <span className="text-lg font-semibold">
            {ASSOCIATION_NAME[lang]}
          </span>
          <div className="flex gap-1">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                className={`rounded px-2.5 py-1 text-sm ${
                  lang === l.code
                    ? "bg-black text-white"
                    : "border border-gray-300 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <nav className="mx-auto flex max-w-5xl flex-wrap gap-6 px-6 py-2.5 text-sm">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              className={`pb-1 ${
                section === item.id
                  ? "border-b-2 border-black font-semibold text-black"
                  : "text-gray-600 hover:text-black"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {section === "home" && (
          <section>
            <h1 className="mb-4 text-3xl font-bold">{t.hero.title}</h1>
            <p className="max-w-3xl text-gray-700">{t.hero.mission}</p>
          </section>
        )}

        {section === "articles" && (
          <section>
            <h1 className="mb-4 text-3xl font-bold">{t.articles.title}</h1>
            <p className="mb-4 text-gray-600">{t.articles.empty}</p>

            <form onSubmit={handleSearch} className="mb-4 flex gap-2">
              <input
                name="q"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="მაგ: Japan economy"
                className="flex-1 rounded border border-gray-300 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                disabled={loadingSearch}
                className="rounded bg-black px-4 py-2 text-sm text-white disabled:opacity-50"
              >
                {loadingSearch ? "იძებნება..." : "ძიება"}
              </button>
            </form>

            {loadingSearch && (
              <p className="text-sm text-gray-500">იძებნება OpenAlex-ში...</p>
            )}

            {searchError && (
              <p className="text-sm text-red-600">{searchError}</p>
            )}

            {!loadingSearch && !searchError && hasSearched && results.length === 0 && (
              <p className="text-sm text-gray-500">სტატიები ვერ მოიძებნა.</p>
            )}

            {results.length > 0 && (
              <div className="mt-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-gray-500">
                    წყარო: OpenAlex
                  </span>
                  <button
                    type="button"
                    onClick={handleSummarize}
                    disabled={loadingSummary}
                    className="rounded border border-black px-3 py-1.5 text-xs font-medium text-black hover:bg-gray-100 disabled:opacity-50"
                  >
                    {loadingSummary
                      ? "მზადდება AI შეჯამება..."
                      : "AI შეჯამება (Gemini)"}
                  </button>
                </div>

                {summaryError && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {summaryError}
                  </div>
                )}

                {summary && (
                  <div className="rounded-lg border border-gray-300 bg-gray-50 p-4">
                    <div className="mb-1 text-xs font-semibold text-gray-700">
                      AI შეჯამება • წყარო: OpenAlex + Gemini API
                    </div>
                    <p className="text-sm leading-relaxed text-gray-800">
                      {summary}
                    </p>
                  </div>
                )}

                <div className="space-y-2">
                  {results.map((item, idx) => (
                    <div
                      key={item.id || `${item.title}-${idx}`}
                      className="rounded-lg border border-gray-200 p-3"
                    >
                      <div className="font-semibold">{item.title}</div>
                      <div className="text-xs text-gray-600">
                        {item.authors} • {item.year}
                      </div>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-block text-xs underline"
                        >
                          წყარო →
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {section === "about" && (
          <section>
            <h1 className="mb-4 text-3xl font-bold">{t.about.title}</h1>
            <p className="max-w-3xl text-gray-700">{t.about.body}</p>
          </section>
        )}

        {section === "students" && (
          <section>
            <h1 className="mb-4 text-3xl font-bold">{t.students.title}</h1>
            <p className="max-w-3xl text-gray-700">{t.students.body}</p>
          </section>
        )}

        {section === "contact" && (
          <section>
            <h1 className="mb-4 text-3xl font-bold">{t.contact.title}</h1>
            <p className="text-gray-600">{t.contact.empty}</p>
          </section>
        )}
      </main>
    </div>
  );
}