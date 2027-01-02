'use client';

import React, { useMemo, useState } from 'react';
import { SDS_CATEGORIES, SDS_MANUFACTURERS, toSDSDocuments } from '@/lib/sds';

const ITEMS_PER_PAGE = 30;

const fieldClass =
  'w-full border-2 border-gray-300 bg-white px-4 py-3 text-base text-gray-900 focus:border-slate-900';

export default function SDSDocumentGrid({ fileNames }: { fileNames: string[] }) {
  const documents = useMemo(() => toSDSDocuments(fileNames), [fileNames]);
  const [manufacturer, setManufacturer] = useState('all');
  const [category, setCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [displayedCount, setDisplayedCount] = useState(ITEMS_PER_PAGE);

  const filtered = useMemo(() => {
    // Every word must match, in any order, so "tire shine" also finds "Shine, Tire".
    const words = searchTerm.toLowerCase().split(/\s+/).filter(Boolean);
    return documents.filter((doc) => {
      const haystack = `${doc.name} ${doc.fileName}`.toLowerCase();
      return (
        (manufacturer === 'all' || doc.manufacturer === manufacturer) &&
        (category === 'all' || doc.category === category) &&
        words.every((word) => haystack.includes(word))
      );
    });
  }, [documents, manufacturer, category, searchTerm]);

  const displayed = filtered.slice(0, displayedCount);

  const update = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setDisplayedCount(ITEMS_PER_PAGE);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
        <div>
          <label htmlFor="sds-search" className="mb-1.5 block text-sm font-semibold text-gray-900">
            Search by product name or code
          </label>
          <input
            id="sds-search"
            type="search"
            value={searchTerm}
            onChange={(e) => update(setSearchTerm)(e.target.value)}
            className={fieldClass}
            autoComplete="off"
          />
        </div>
        <div>
          <label htmlFor="sds-category" className="mb-1.5 block text-sm font-semibold text-gray-900">
            Category
          </label>
          <select
            id="sds-category"
            value={category}
            onChange={(e) => update(setCategory)(e.target.value)}
            className={fieldClass}
          >
            <option value="all">All categories</option>
            {SDS_CATEGORIES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by manufacturer">
        {[{ id: 'all', name: 'All brands' }, ...SDS_MANUFACTURERS].map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={manufacturer === option.id}
            onClick={() => update(setManufacturer)(option.id)}
            className={`min-h-11 cursor-pointer border-2 px-4 text-sm font-semibold ${
              manufacturer === option.id
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-gray-300 bg-white text-gray-800 hover:border-slate-900'
            }`}
          >
            {option.name}
          </button>
        ))}
      </div>

      <p className="mt-6 mb-2 text-sm text-gray-600" role="status">
        Showing {displayed.length} of {filtered.length} safety data sheet{filtered.length === 1 ? '' : 's'}
      </p>

      {filtered.length > 0 ? (
        <ul className="divide-y divide-gray-200 border border-gray-200 bg-white">
          {displayed.map((doc) => (
            <li key={doc.fileName} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-gray-900 wrap-break-word">{doc.name}</h2>
                <p className="mb-0 text-sm text-gray-600">
                  {SDS_MANUFACTURERS.find((m) => m.id === doc.manufacturer)?.name}
                  {doc.category !== 'Other' && ` · ${doc.category}`}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View PDF: ${doc.name}`}
                  className="flex min-h-11 flex-1 items-center justify-center bg-[#f0da11] px-4 text-sm font-semibold text-gray-900 hover:bg-[#d0b211]"
                >
                  View PDF
                </a>
                <a
                  href={doc.url}
                  download={doc.fileName}
                  aria-label={`Download: ${doc.name}`}
                  className="flex min-h-11 flex-1 items-center justify-center border-2 border-gray-300 px-4 text-sm font-semibold text-gray-800 hover:border-slate-900"
                >
                  Download
                </a>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="border border-gray-200 bg-white p-8 text-center">
          <p className="font-semibold text-gray-900">No matching safety data sheet</p>
          <p className="mb-0 text-gray-600">
            Try a shorter product name, or call{' '}
            <a href="tel:612-408-9010" className="font-semibold text-gray-900 underline">
              (612) 408-9010
            </a>{' '}
            and we will send it to you.
          </p>
        </div>
      )}

      {displayedCount < filtered.length && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setDisplayedCount((count) => count + ITEMS_PER_PAGE)}
            className="min-h-11 cursor-pointer border-2 border-slate-900 px-6 text-sm font-semibold text-slate-900 hover:bg-slate-900 hover:text-white"
          >
            Load more ({filtered.length - displayedCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
