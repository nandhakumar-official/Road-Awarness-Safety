import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Compass,
  FileWarning,
  Menu,
  ShieldCheck,
  Signpost,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t, UI_STRINGS } from '../../data/i18n';
import { LanguageToggle } from './LanguageToggle';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (hash: string) => void;
  completedCount: number;
  totalCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  completedCount,
  totalCount,
}) => {
  const { language } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const isHome = currentRoute === '/' || currentRoute === '';
  const isCourse = currentRoute.startsWith('/course');
  const isSigns = currentRoute.startsWith('/signs');
  const isReport = currentRoute.startsWith('/report');

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const navItems = [
    {
      path: '/',
      href: '#/',
      active: isHome,
      label: t(UI_STRINGS.navHome, language),
      icon: Compass,
      iconClass: '',
      badge: undefined as string | undefined,
    },
    {
      path: '/signs',
      href: '#/signs',
      active: isSigns,
      label: t(UI_STRINGS.navSigns, language),
      icon: Signpost,
      iconClass: '',
      badge: undefined as string | undefined,
    },
    {
      path: '/course',
      href: '#/course',
      active: isCourse,
      label: t(UI_STRINGS.navCourse, language),
      icon: BookOpen,
      iconClass: '',
      badge: totalCount > 0 ? `${completedCount}/${totalCount}` : undefined,
    },
    {
      path: '/report',
      href: '#/report',
      active: isReport,
      label: t(UI_STRINGS.navReport, language),
      icon: FileWarning,
      iconClass: 'text-amber-500 dark:text-amber-400',
      badge: undefined as string | undefined,
    },
  ];

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-[#111317]/95 backdrop-blur-md border-b border-stone-800"
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none min-w-0 flex-1 md:flex-initial"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#0D6E46] text-white flex items-center justify-center shadow-sm group-hover:bg-[#0B5A39] transition-colors shrink-0">
            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="leading-tight min-w-0">
            <span className="block font-display font-bold text-white text-sm sm:text-base tracking-tight truncate">
              {t(UI_STRINGS.brandName, language)}
            </span>
            <span className="hidden lg:block text-[11px] font-medium text-stone-400 truncate">
              {t(UI_STRINGS.leftHandNotice, language)}
            </span>
          </div>
        </a>

        {/* Desktop & Tablet Navigation */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.path}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={item.active ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-lg text-xs lg:text-sm font-semibold whitespace-nowrap transition-colors ${
                    item.active
                      ? 'bg-stone-800 text-white'
                      : 'text-stone-400 hover:bg-stone-800/60 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${item.iconClass}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] rounded-md bg-emerald-700 text-white font-mono tabular-nums">
                      {item.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          <LanguageToggle />

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-700 bg-[#181B22] text-stone-200 hover:text-white hover:border-stone-500 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600/50 shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="md:hidden overflow-hidden border-t border-stone-800 bg-[#14171D]"
          >
            <div className="max-w-6xl mx-auto px-3 py-3 space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.path}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    aria-current={item.active ? 'page' : undefined}
                    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      item.active
                        ? 'bg-[#0D6E46]/20 border border-emerald-500/40 text-white'
                        : 'text-stone-300 border border-transparent hover:bg-stone-800/70 hover:text-white'
                    }`}
                  >
                    <span className="inline-flex items-center gap-3 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          item.iconClass ||
                          (item.active ? 'text-emerald-400' : 'text-stone-400')
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>

                    {item.badge && (
                      <span className="px-2 py-0.5 text-[11px] rounded-md bg-emerald-700 text-white font-mono tabular-nums shrink-0">
                        {item.badge}
                      </span>
                    )}
                  </a>
                );
              })}

              <div className="pt-2 mt-1 border-t border-stone-800/80 px-1 flex items-center justify-between text-[11px] font-medium text-stone-400">
                <span>{t(UI_STRINGS.leftHandNotice, language)}</span>
                <span className="text-emerald-400 font-mono tabular-nums">
                  {completedCount}/{totalCount}
                </span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
