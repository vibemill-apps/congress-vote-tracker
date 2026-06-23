"use client";

import { useState } from "react";
import { articleData, timelineData, methodologyNotes } from "@/lib/data";

export default function Page() {
  const [showMethodology, setShowMethodology] = useState(false);
  const [activeChartTab, setActiveChartTab] = useState("votes");

  return (
    <main className="max-w-[640px] mx-auto px-6 py-12 md:py-20">
      {/* Magazine-style hero */}
      <header className="mb-12">
        <p className="text-sm uppercase tracking-widest text-neutral-500 mb-4 font-sans">
          Congress &bull; Foreign Policy
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight text-neutral-900 mb-4">
          {articleData.title}
        </h1>
        <p className="text-xl md:text-2xl font-serif italic text-neutral-500 mb-8 leading-snug">
          {articleData.subtitle}
        </p>
        <div className="border-t border-b border-neutral-200 py-6 mb-6">
          <p className="text-7xl md:text-8xl font-bold font-serif text-neutral-900 tracking-tight">
            {articleData.heroNumber}
          </p>
          <p className="text-sm uppercase tracking-wider text-neutral-400 mt-1 font-sans">
            {articleData.heroLabel}
          </p>
        </div>
        <p className="text-lg font-serif leading-relaxed text-neutral-700">
          {articleData.lede}
        </p>
      </header>

      {/* Narrative body */}
      <div className="space-y-5 text-base md:text-lg font-serif leading-relaxed text-neutral-800">
        {articleData.paragraphs.map((para, idx) => (
          <p key={idx}>
            {para.split(/(\d+[.,]?\d*)/g).map((part, i) => {
              const num = parseFloat(part.replace(/,/g, ''));
              if (!isNaN(num) && part.length > 0) {
                return (
                  <span
                    key={i}
                    className="cursor-pointer text-neutral-900 font-semibold underline decoration-dotted decoration-neutral-400 underline-offset-4 hover:text-blue-700 transition-colors"
                    onClick={() => setActiveChartTab('votes')}
                    title="Click to highlight related data"
                  >
                    {part}
                  </span>
                );
              }
              return <span key={i}>{part}</span>;
            })}
          </p>
        ))}
        {articleData.extendedAnalysis && (
          <div className="mt-6">
            <button
              onClick={() => setShowMethodology(!showMethodology)}
              className="text-sm font-sans uppercase tracking-wider text-blue-600 hover:text-blue-800 transition-colors"
            >
              {showMethodology ? '▲ Collapse analysis' : '▼ Read more analysis'}
            </button>
            {showMethodology && (
              <div className="mt-4 p-4 border-l-4 border-blue-200 bg-blue-50 rounded-r-md space-y-3">
                {articleData.extendedAnalysis.map((analysisPara, i) => (
                  <p key={i} className="text-sm font-sans leading-relaxed text-neutral-700">
                    {analysisPara}
                  </p>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sparse data section: inline timeline + small chart */}
      <section className="mt-16 border-t border-neutral-200 pt-10">
        <h2 className="text-sm uppercase tracking-widest text-neutral-500 mb-6 font-sans">
          The numbers behind the vote
        </h2>

        {/* Tab toggle for chart */}
        <div className="flex gap-4 mb-6 font-sans text-sm">
          <button
            onClick={() => setActiveChartTab('votes')}
            className={`pb-1 border-b-2 transition-colors ${
              activeChartTab === 'votes'
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-400 hover:text-neutral-600'
            }`}
          >
            Vote breakdown
          </button>
          <button
            onClick={() => setActiveChartTab('timeline')}
            className={`pb-1 border-b-2 transition-colors ${
              activeChartTab === 'timeline'
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-400 hover:text-neutral-600'
            }`}
          >
            Key dates
          </button>
        </div>

        {activeChartTab === 'votes' && (
          <div className="mb-8">
            <p className="text-xs font-sans uppercase tracking-wider text-neutral-400 mb-3">
              Senate vote by party
            </p>
            <div className="space-y-2">
              {timelineData.voteBreakdown.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-20 text-sm font-sans text-neutral-600">
                    {item.label}
                  </span>
                  <div className="flex-1 h-5 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.votes > 30 ? 'bg-blue-700' : 'bg-neutral-300'
                      }`}
                      style={{ width: `${(item.votes / 55) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-mono text-neutral-700 w-16 text-right">
                    {item.votes}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-neutral-400 mt-3 font-sans">
              Source: NPR vote tally &bull; 55 votes needed for majority
            </p>
          </div>
        )}

        {activeChartTab === 'timeline' && (
          <div className="mb-8">
            <ul className="space-y-4">
              {timelineData.keyDates.map((event, i) => (
                <li key={i} className="flex gap-4">
                  <span className="text-sm font-mono text-neutral-500 w-28 shrink-0 pt-0.5">
                    {event.date}
                  </span>
                  <div className="border-l-2 border-neutral-200 pl-4 pb-2">
                    <p className="text-sm font-serif text-neutral-800">{event.event}</p>
                    <p className="text-xs text-neutral-400 mt-1 font-sans">
                      {event.source}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Methodology toggle */}
        <div className="mt-6">
          <button
            onClick={() => setShowMethodology(!showMethodology)}
            className="text-xs font-sans uppercase tracking-wider text-neutral-400 hover:text-neutral-600 transition-colors"
          >
            {showMethodology ? 'Hide methodology' : 'Show methodology'}
          </button>
          {showMethodology && (
            <div className="mt-3 p-4 border border-neutral-200 rounded-md bg-neutral-50">
              <p className="text-xs font-sans leading-relaxed text-neutral-600">
                {methodologyNotes}
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
// recheck this
