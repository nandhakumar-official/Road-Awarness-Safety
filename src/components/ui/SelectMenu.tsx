import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  sublabel?: string;
}

interface SelectMenuProps {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
  icon?: React.ReactNode;
  headerTitle?: string;
  align?: 'left' | 'right';
  mobileAlign?: 'left' | 'right';
  fullWidthOnMobile?: boolean;
  menuWidthClass?: string;
}

export const SelectMenu: React.FC<SelectMenuProps> = ({
  value,
  options,
  onChange,
  ariaLabel,
  icon,
  headerTitle,
  align = 'right',
  mobileAlign,
  fullWidthOnMobile = false,
  menuWidthClass = 'w-56',
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value) || options[0];

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const resolvedMobileAlign = mobileAlign ?? align;
  const alignClasses =
    resolvedMobileAlign === align
      ? align === 'right'
        ? 'right-0'
        : 'left-0'
      : resolvedMobileAlign === 'left'
        ? align === 'right'
          ? 'left-0 sm:left-auto sm:right-0'
          : 'left-0'
        : align === 'left'
          ? 'right-0 sm:right-auto sm:left-0'
          : 'right-0';

  return (
    <div
      ref={rootRef}
      className={`relative ${fullWidthOnMobile ? 'w-full sm:w-auto' : 'inline-block'}`}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        className={`${
          fullWidthOnMobile ? 'w-full sm:w-auto' : ''
        } inline-flex items-center justify-between gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-emerald-600/40 ${
          open
            ? 'bg-white dark:bg-[#1E222A] border-emerald-600/60 dark:border-emerald-500/50 text-stone-900 dark:text-white shadow-sm'
            : 'bg-white/90 dark:bg-[#181B22] border-stone-300/90 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500'
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          {icon}
          <span className="truncate">{selected?.label}</span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-stone-500 dark:text-stone-400 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180 text-emerald-600 dark:text-emerald-400' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label={ariaLabel}
            initial={{ opacity: 0, y: 4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className={`absolute ${alignClasses} mt-1.5 ${menuWidthClass} max-w-[calc(100vw-1.5rem)] max-h-72 overflow-y-auto rounded-xl bg-white dark:bg-[#181B22] border border-stone-200 dark:border-stone-700 shadow-xl shadow-stone-900/10 dark:shadow-black/60 p-1.5 z-50`}
          >
            {headerTitle && (
              <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500 border-b border-stone-100 dark:border-stone-800 mb-1">
                {headerTitle}
              </div>
            )}
            {options.map((opt) => {
              const active = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition-colors ${
                    active
                      ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-semibold'
                      : 'text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/80'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block text-sm leading-tight truncate">
                      {opt.label}
                    </span>
                    {opt.sublabel && (
                      <span className="block text-[11px] text-stone-500 dark:text-stone-400">
                        {opt.sublabel}
                      </span>
                    )}
                  </div>
                  {active && (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
