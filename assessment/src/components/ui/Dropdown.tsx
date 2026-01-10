"use client";

import type { SelectHTMLAttributes } from "react";

interface DropdownOption {
  label: string;
  value: string;
}

interface DropdownProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: DropdownOption[];
}

export default function Dropdown({ label, options, ...props }: DropdownProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm text-text-secondary font-medium">
          {label}
        </label>
      )}
      <select
        className="border border-gray-300 rounded-[var(--radius-base)] px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
