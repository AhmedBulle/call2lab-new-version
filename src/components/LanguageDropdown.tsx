import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ChevronDown, Check } from "lucide-react";

type Lang = { code: string; label: string; flag: string };

const LANGS: Lang[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "so", label: "Somali", flag: "🇸🇴" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
];

const LanguageDropdown: React.FC = () => {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const active = LANGS.find((l) => l.code === i18n.language) ?? LANGS[0];

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
    document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border bg-white text-sm shadow-sm hover:shadow-md transition"
      >
        <span className="text-lg leading-none">{active.flag}</span>
        <span className="whitespace-nowrap">{active.label}</span>
        <ChevronDown className="w-4 h-4" />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-activedescendant={active.code}
          className="absolute right-0 mt-2 w-44 bg-white border rounded-md shadow-lg overflow-hidden z-50"
        >
          {LANGS.map((lang) => {
            const selected = lang.code === active.code;
            return (
              <li
                key={lang.code}
                id={lang.code}
                role="option"
                aria-selected={selected}
                onClick={() => changeLanguage(lang.code)}
                onKeyDown={(e) => { if (e.key === "Enter") changeLanguage(lang.code); }}
                tabIndex={0}
                className={`flex items-center justify-between gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 ${
                  selected ? "bg-emerald-50" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{lang.flag}</span>
                  <span className="truncate">{lang.label}</span>
                </div>
                {selected && <Check className="w-4 h-4 text-emerald-600" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default LanguageDropdown;
