"use client";

import type { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export default function Textarea({ label, ...props }: TextareaProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm text-text-secondary font-medium">
          {label}
        </label>
      )}
      <textarea
        className="w-full px-3 py-2 border border-gray-300 rounded-[var(--radius-base)] focus:outline-none focus:ring-1 focus:ring-primary"
        rows={4}
        {...props}
      />
    </div>
  );
}
