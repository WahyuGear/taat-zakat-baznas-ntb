"use client";

import { useRef, useState } from "react";

type DateFilterInputProps = {
  name: string;
  label: string;
  defaultValue?: string;
};

export default function DateFilterInput({
  name,
  label,
  defaultValue = "",
}: DateFilterInputProps) {
  const [value, setValue] = useState(defaultValue);
  const inputRef = useRef<HTMLInputElement>(null);

  function openCalendar() {
    inputRef.current?.showPicker?.();
  }

  function clearDate() {
    setValue("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (
      event.key === "Backspace" ||
      event.key === "Delete"
    ) {
      event.preventDefault();
      clearDate();
    }
  }

  function formatDate(date: string) {
    if (!date) return "Pilih tanggal";

    const [year, month, day] = date.split("-");

    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(
      new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
      )
    );
  }

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold">
        {label}
      </label>

      <div className="relative">
        <button
          type="button"
          onClick={openCalendar}
          className="flex h-11 w-full items-center justify-between rounded-xl border border-gray-200 bg-white px-4 text-left text-sm transition hover:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
        >
          <span
            className={
              value
                ? "text-gray-800"
                : "text-gray-400"
            }
          >
            {formatDate(value)}
          </span>

          <span className="text-base">
            📅
          </span>
        </button>

        <input
          ref={inputRef}
          type="date"
          name={name}
          value={value}
          onChange={(event) =>
            setValue(event.target.value)
          }
          onKeyDown={handleKeyDown}
          className="pointer-events-none absolute h-0 w-0 opacity-0"
          tabIndex={-1}
        />

        {value && (
          <button
            type="button"
            onClick={clearDate}
            className="absolute right-10 top-1/2 -translate-y-1/2 text-lg leading-none text-gray-400 hover:text-gray-700"
            aria-label={`Hapus ${label}`}
            title="Hapus tanggal"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}