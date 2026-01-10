"use client";

import { InputHTMLAttributes, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export default function Input({
  label,
  type = "text",
  ...props
}: InputProps) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm text-text-secondary">
          {label}
        </label>
      )}

      <div className="relative">
        <input
          type={isPassword && show ? "text" : type}
          className="w-full px-3 py-2 border border-gray-300 rounded-[var(--radius-base)] focus:outline-none focus:ring-1 focus:ring-primary"
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}
