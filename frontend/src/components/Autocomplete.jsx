import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin } from 'lucide-react';
import { searchStations } from '../api';

export default function Autocomplete({ value, initialLabel = '', onChange, placeholder, label }) {
  const [query, setQuery] = useState(initialLabel);
  const [options, setOptions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const wrapperRef = useRef(null);
  const ignoreNextEffect = useRef(false);

  // Sync internal query with prop (important for "Swap")
  useEffect(() => {
    if (initialLabel !== undefined) {
      ignoreNextEffect.current = true; // Prevent search on programmatic update
      setQuery(initialLabel);
      setOptions([]);
      setIsOpen(false);
      setSelectedIndex(-1);
    }
  }, [initialLabel]);

  // Clear query if parent value is cleared (e.g. on new search)
  useEffect(() => {
    if (!value) {
      setQuery('');
      setOptions([]);
      setIsOpen(false);
    }
  }, [value]);

  useEffect(() => {
    const fetchOptions = async () => {
      // Check both at start AND inside to prevent race conditions with debounce
      if (ignoreNextEffect.current) {
        ignoreNextEffect.current = false;
        return;
      }

      if (query.trim().length > 1) {
        try {
          const res = await searchStations(query);
          // Final safety check: if we've been told to ignore since the call started
          if (ignoreNextEffect.current) {
            ignoreNextEffect.current = false;
            return;
          }
          setOptions(res);
          setIsOpen(true);
          setSelectedIndex(-1);
        } catch (error) {
          console.error(error);
        }
      } else {
        setOptions([]);
        setIsOpen(false);
        setSelectedIndex(-1);
      }
    };
    
    const timeoutId = setTimeout(() => {
      fetchOptions();
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [wrapperRef]);

  const handleSelect = (opt) => {
    ignoreNextEffect.current = true;
    setQuery(opt.label);
    onChange(opt.code, opt.label); // Pass label too
    setIsOpen(false);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!isOpen || options.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < options.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : options.length - 1));
    } else if (e.key === 'Enter') {
      if (selectedIndex >= 0) {
        e.preventDefault();
        handleSelect(options[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <label className="block text-sm font-semibold text-slate-700 mb-1 ml-1">{label}</label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
          <MapPin size={18} />
        </div>
        <input
          type="text"
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (query.length > 1 && options.length > 0) setIsOpen(true);
          }}
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition-all shadow-sm"
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (value !== e.target.value) {
                onChange('', ''); // reset exact match
            }
          }}
        />
      </div>
      
      {isOpen && options.length > 0 && (
        <ul className="absolute z-[60] w-full mt-1 bg-white border border-slate-100 rounded-xl shadow-xl max-h-60 overflow-auto py-1">
          {options.map((opt, i) => (
            <li
              key={`${opt.code}-${i}`}
              className={`px-4 py-2 cursor-pointer flex items-center gap-2 transition-colors border-b border-slate-50 last:border-0 ${
                selectedIndex === i ? 'bg-indigo-50 text-brand-dark' : 'hover:bg-slate-50 text-slate-800'
              }`}
              onClick={() => handleSelect(opt)}
              onMouseEnter={() => setSelectedIndex(i)}
            >
              <span className={`text-sm font-medium ${selectedIndex === i ? 'font-bold' : ''}`}>{opt.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
