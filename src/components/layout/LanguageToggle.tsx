import React from 'react';
import { Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../../data/i18n';
import { Language } from '../../types/scenario';
import { SelectMenu } from '../ui/SelectMenu';

export const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useApp();

  const options = SUPPORTED_LANGUAGES.map((l) => ({
    value: l.code,
    label: l.code === 'en' ? 'English' : l.nativeLabel,
    sublabel: l.englishName,
  }));

  return (
    <SelectMenu
      value={language}
      options={options}
      onChange={(val) => setLanguage(val as Language)}
      ariaLabel="Select language"
      headerTitle="Language / மொழி"
      icon={<Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />}
    />
  );
};
