"use client";

import { useId, useState } from 'react';
import { Search } from 'lucide-react';

type Piece = { id?: string | number; name?: string; desc?: string };
type Sort = 'featured' | 'name-asc' | 'name-desc';

export function useCollectionBrowse<T extends Piece>(items: T[]) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('featured');
  const words = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const visibleItems = items.filter(item => {
    const searchable = `${item.name || ''} ${item.desc || ''} MFK-${item.id || ''}`.toLocaleLowerCase();
    return words.every(word => searchable.includes(word));
  });
  if (sort !== 'featured') visibleItems.sort((a, b) =>
    (a.name || '').localeCompare(b.name || '', 'en', {numeric:true}) * (sort === 'name-asc' ? 1 : -1));
  return {visibleItems, query, setQuery, sort, setSort};
}

export function CollectionBrowseTools({query, setQuery, sort, setSort, count, total}: {
  query: string; setQuery: (value: string) => void;
  sort: Sort; setSort: (value: Sort) => void;
  count: number; total: number;
}) {
  const id = useId();
  return <div className="mb-7 space-y-3">
    <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4">
      <div>
        <label htmlFor={`${id}-search`} className="block mb-2 text-xs tracking-wide text-white/80">Find a piece in this collection</label>
        <div className="relative">
          <Search aria-hidden="true" className="absolute left-3.5 top-3.5 h-4 w-4 text-accent pointer-events-none" />
          <input id={`${id}-search`} type="search" value={query} onChange={event => setQuery(event.target.value)} maxLength={100} placeholder="Name, colour or style code" className="w-full min-h-11 rounded-lg border border-white/25 bg-black/20 pl-10 pr-3 text-base text-white placeholder:text-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent" />
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-sort`} className="block mb-2 text-xs tracking-wide text-white/80">Sort by</label>
        <select id={`${id}-sort`} value={sort} onChange={event => setSort(event.target.value as Sort)} className="min-h-11 w-full sm:w-44 rounded-lg border border-white/25 bg-[#1a0505] px-3 text-base text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
          <option value="featured">Collection order</option>
          <option value="name-asc">Name: A–Z</option>
          <option value="name-desc">Name: Z–A</option>
        </select>
      </div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-white/75">
      <p role="status" aria-live="polite">{query.trim() ? `${count} of ${total}` : total} {count === 1 ? 'piece' : 'pieces'}</p>
      {query && <button type="button" onClick={() => setQuery('')} className="min-h-11 text-accent underline underline-offset-4">Clear search</button>}
    </div>
    {total > 0 && count === 0 && <p className="rounded-lg border border-white/15 p-6 text-center text-sm text-white/85">No pieces match your search. Try a different name, colour or style code.</p>}
  </div>;
}
