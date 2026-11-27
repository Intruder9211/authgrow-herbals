"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { ChevronDown, Check, Search, X } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
  group?: string;
  badge?: string;
}

interface CustomSelectProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: CustomSelectOption[];
  placeholder?: string;
  searchable?: boolean;
  error?: boolean;
  className?: string;
}

export function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  searchable,
  error = false,
  className = "",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const showSearch = searchable ?? options.length > 6;

  const closeDropdown = () => {
    setOpen(false);
    setQuery("");
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        closeDropdown();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeDropdown();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open && showSearch) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [open, showSearch]);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        (opt.group && opt.group.toLowerCase().includes(q)) ||
        (opt.badge && opt.badge.toLowerCase().includes(q))
    );
  }, [options, query]);

  const groupedOptions = useMemo(() => {
    const groups = new Map<string, CustomSelectOption[]>();
    for (const opt of filteredOptions) {
      const g = opt.group || "";
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g)!.push(opt);
    }
    return Array.from(groups.entries());
  }, [filteredOptions]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          if (open) {
            closeDropdown();
          } else {
            setOpen(true);
          }
        }}
        className={`flex w-full items-center justify-between gap-2 rounded-[7px] border bg-white px-3.5 py-2.5 text-left text-[14.5px] transition-colors focus:border-[#36945D] focus:outline-none ${
          error
            ? "border-[#C94C4C]"
            : open
            ? "border-[#36945D] ring-2 ring-[#36945D]/15"
            : "border-[#D6DED5] hover:border-[#BAC8BA]"
        }`}
      >
        <span
          className={`truncate ${
            selectedOption ? "font-medium text-[#18231D]" : "text-[#54645B]"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#54645B] transition-transform duration-200 ${
            open ? "rotate-180 text-[#36945D]" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 z-50 mt-1.5 overflow-hidden rounded-[10px] border border-[#BAC8BA] bg-white shadow-[0_18px_40px_-14px_rgba(18,61,43,0.22)]"
        >
          {showSearch && (
            <div className="border-b border-[#E5EAE4] bg-[#FCFDF9] p-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#54645B]" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search options..."
                  className="w-full rounded-[6px] border border-[#D6DED5] bg-white pl-8 pr-7 py-1.5 text-[13.5px] text-[#18231D] placeholder:text-[#879188] focus:border-[#36945D] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#879188] hover:text-[#18231D]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="max-h-[250px] overflow-y-auto p-1.5 space-y-1">
            {groupedOptions.length === 0 ? (
              <div className="px-3 py-4 text-center text-[13px] text-[#54645B]">
                No matching options found.
              </div>
            ) : (
              groupedOptions.map(([groupName, items]) => (
                <div key={groupName || "ungrouped"}>
                  {groupName && (
                    <div className="px-2.5 pt-2 pb-1 text-[10.5px] font-bold uppercase tracking-[0.11em] text-[#36945D]">
                      {groupName}
                    </div>
                  )}
                  <div className="space-y-0.5">
                    {items.map((opt) => {
                      const isSelected = opt.value === value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            onChange(opt.value);
                            closeDropdown();
                          }}
                          className={`flex w-full items-center justify-between gap-2 rounded-[6px] px-2.5 py-2 text-left text-[13.5px] transition-colors ${
                            isSelected
                              ? "bg-[#EDF3EA] font-bold text-[#123D2B]"
                              : "font-medium text-[#18231D] hover:bg-[#F5F7F0]"
                          }`}
                        >
                          <span className="truncate">{opt.label}</span>
                          <span className="flex items-center gap-1.5 shrink-0">
                            {opt.badge && (
                              <span className="rounded bg-[#E5EFE4] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#174B35]">
                                {opt.badge}
                              </span>
                            )}
                            {isSelected && (
                              <Check className="h-3.5 w-3.5 text-[#36945D]" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
