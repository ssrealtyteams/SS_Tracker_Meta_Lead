'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, UserRound } from 'lucide-react';

export interface EmployeeOption {
  id: string;
  name: string;
  avatar: string;
}

interface EmployeeGridSelectProps {
  employees: EmployeeOption[];
  value: string;
  onChange: (name: string) => void;
  placeholder?: string;
}

export default function EmployeeGridSelect({
  employees,
  value,
  onChange,
  placeholder = '-- Apni Photo / Naam Select Karein --',
}: EmployeeGridSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedEmployee = employees.find((emp) => emp.name === value);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside, { passive: true });
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Bring the opened list into view; the page itself scrolls (no inner scroll box that traps touches)
  useEffect(() => {
    if (isOpen) containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [isOpen]);

  const handleSelect = (empName: string) => {
    onChange(empName);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative w-full scroll-mt-3 ${isOpen ? 'z-40' : 'z-10'}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`w-full bg-white border-2 rounded-2xl px-3.5 py-2.5 text-left flex items-center justify-between gap-3 transition-all cursor-pointer outline-none shadow-xs ${
          isOpen
            ? 'border-indigo-500 ring-4 ring-indigo-500/15'
            : selectedEmployee
            ? 'border-emerald-400 hover:border-emerald-500 bg-emerald-50/25'
            : 'border-slate-300 hover:border-indigo-400'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          {selectedEmployee ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedEmployee.avatar}
                alt={selectedEmployee.name}
                className="w-11 h-11 rounded-xl object-cover border border-slate-200 bg-slate-50 shrink-0 shadow-2xs"
              />
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                  {selectedEmployee.name}
                </p>
                <p className="text-[11px] font-semibold text-emerald-600">
                  Photo Selected &bull; Tap to change
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-500 flex items-center justify-center shrink-0">
                <UserRound className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-700 truncate">{placeholder}</p>
                <p className="text-[11px] text-slate-500">Yahan click karke apni photo chunein</p>
              </div>
            </>
          )}
        </div>

        <div
          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
            isOpen ? 'bg-indigo-100 text-indigo-700 rotate-180' : 'bg-slate-100 text-slate-500'
          }`}
        >
          <ChevronDown className="w-5 h-5" />
        </div>
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label="Employee list"
          className="mt-2 w-full bg-white border-2 border-indigo-200 rounded-2xl shadow-2xl shadow-slate-900/15 p-3 sm:p-4"
        >
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-700">
              👇 Apni Photo par Click Karein
            </span>
            <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
              {employees.length} Staff
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {employees.map((emp) => {
              const isSelected = value === emp.name;
              return (
                <button
                  key={emp.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(emp.name)}
                  className={`relative group flex flex-col items-center p-2 sm:p-2.5 rounded-2xl border-2 transition-all cursor-pointer active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/90 ring-2 ring-indigo-500/20 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-sm">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}

                  <div
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 bg-slate-50 shrink-0 transition-transform group-hover:scale-[1.03] ${
                      isSelected ? 'border-indigo-500' : 'border-slate-200'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={emp.avatar}
                      alt={emp.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <span
                    className={`mt-1.5 text-[11px] sm:text-xs font-bold text-center leading-tight break-words w-full ${
                      isSelected ? 'text-indigo-800' : 'text-slate-800'
                    }`}
                  >
                    {emp.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
