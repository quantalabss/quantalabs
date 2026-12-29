"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
  desc?: string;
}

interface CustomSelectProps {
  label: string;
  placeholder?: string;
  value: string;
  options: CustomSelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
}

export default function CustomSelect({
  label,
  placeholder = "Select an option...",
  value,
  options,
  onChange,
  disabled = false,
  error = false,
  errorMessage,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="space-y-2 relative" ref={containerRef}>
      <span className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block font-medium">
        {label}
      </span>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors border cursor-pointer disabled:opacity-50 ${
          open
            ? "bg-white border-[#4E6300]"
            : error
              ? "bg-[#F6F8F0] border-red-500"
              : "bg-[#F6F8F0] border-[#E4E8DA] hover:border-[#4E6300]/60"
        }`}
      >
        <span className={selectedOption ? "text-[#0D0F0C] truncate pr-2" : "text-gray-400 truncate pr-2"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#4E6300] shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute z-30 left-0 right-0 mt-1 bg-white border border-[#4E6300] shadow-xl max-h-72 overflow-y-auto">
          {options.map((option) => {
            const selected = value === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`w-full text-left px-4 py-3 border-b border-[#E4E8DA] last:border-b-0 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                  selected
                    ? "bg-[#F6F8F0] border-l-2 border-l-[#4E6300]"
                    : "hover:bg-[#F6F8F0]"
                }`}
              >
                <div>
                  <div className={`text-sm font-medium ${selected ? "text-[#4E6300]" : "text-[#0D0F0C]"}`}>
                    {option.label}
                  </div>
                  {option.desc && (
                    <div className="text-xs text-[#4a4843] mt-0.5">
                      {option.desc}
                    </div>
                  )}
                </div>
                {selected && <Check className="w-4 h-4 text-[#4E6300] shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>
      )}

      {error && errorMessage && (
        <p className="text-xs text-red-600 font-medium">{errorMessage}</p>
      )}
    </div>
  );
}
