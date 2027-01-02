import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { COUNTRIES } from '../data/countries';

interface CountrySelectProps {
  value: string;
  onChange: (countryName: string) => void;
}

export function CountrySelect({ value, onChange }: CountrySelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full bg-white border border-neutral-300 px-4 py-3 rounded-2xl text-sm text-neutral-900 focus:outline-none focus:border-amber-700 shadow-sm flex items-center justify-between gap-2"
      >
        <span className={value ? 'text-neutral-900 truncate' : 'text-neutral-400 truncate'}>
          {value || 'Select country'}
        </span>
        <ChevronDown className="w-4 h-4 text-neutral-500 shrink-0" />
      </button>

      {open && (
        <div className="absolute left-0 right-0 mt-1.5 bg-white border border-neutral-300 rounded-2xl shadow-2xl z-50 overflow-hidden">
          <div className="p-2 border-b border-neutral-200 flex items-center gap-2 bg-neutral-50">
            <Search className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country..."
              className="w-full text-xs text-neutral-900 placeholder-neutral-400 bg-transparent focus:outline-none"
            />
          </div>
          <div className="max-h-48 overflow-y-auto divide-y divide-neutral-100">
            {filtered.length === 0 ? (
              <div className="px-3 py-2.5 text-xs text-neutral-500">No country found</div>
            ) : (
              filtered.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => {
                    onChange(c.name);
                    setOpen(false);
                    setQuery('');
                  }}
                  className={`w-full text-left px-3.5 py-2 text-xs hover:bg-amber-50 transition-colors flex items-center justify-between ${
                    value === c.name ? 'bg-amber-50 font-semibold text-amber-800' : 'text-neutral-800'
                  }`}
                >
                  <span>{c.name}</span>
                  <span className="text-[10px] text-neutral-400">{c.code}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface PhoneCodeSelectProps {
  value: string;
  onChange: (dialCode: string) => void;
}

export function PhoneCodeSelect({ value, onChange }: PhoneCodeSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dialCode.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="h-full bg-white border border-neutral-300 px-3 py-3 rounded-2xl text-sm tabular-nums text-neutral-900 focus:outline-none focus:border-amber-700 shadow-sm flex items-center gap-1.5 min-w-[84px] justify-between"
      >
        <span className="font-medium">{value}</span>
        <ChevronDown className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
      </button>

      {open && (
        <div className="absolute left-0 mt-1.5 w-64 bg-white border border-neutral-300 rounded-2xl shadow-2xl z-50 overflow-hidden">
          <div className="p-2 border-b border-neutral-200 flex items-center gap-2 bg-neutral-50">
            <Search className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or +code..."
              className="w-full text-xs text-neutral-900 placeholder-neutral-400 bg-transparent focus:outline-none"
            />
          </div>
          <div className="max-h-48 overflow-y-auto divide-y divide-neutral-100">
            {filtered.length === 0 ? (
              <div className="px-3 py-2.5 text-xs text-neutral-500">No code found</div>
            ) : (
              filtered.map((c) => (
                <button
                  key={`${c.code}-${c.dialCode}`}
                  type="button"
                  onClick={() => {
                    onChange(c.dialCode);
                    setOpen(false);
                    setQuery('');
                  }}
                  className={`w-full text-left px-3.5 py-2 text-xs hover:bg-amber-50 transition-colors flex items-center justify-between gap-2 ${
                    value === c.dialCode ? 'bg-amber-50 font-semibold text-amber-800' : 'text-neutral-800'
                  }`}
                >
                  <span className="truncate">{c.name}</span>
                  <span className="tabular-nums font-medium text-neutral-600 shrink-0">{c.dialCode}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
