"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'es' | 'fr' | 'hi' | 'mr';

const translations = {
  en: {
    settings: {
      title: 'Settings',
      appearance: {
        title: 'Appearance',
        description: 'Customize the look and feel of the application.',
      },
      language: {
        label: 'Language',
      },
      darkMode: {
        label: 'Dark Mode',
      },
    },
  },
  hi: {
    settings: {
      title: 'सेटिंग्स',
      appearance: {
        title: 'दिखावट',
        description: 'एप्लिकेशन के रंग-रूप को अनुकूलित करें।',
      },
      language: {
        label: 'भाषा',
      },
      darkMode: {
        label: 'डार्क मोड',
      },
    },
  },
  mr: {
    settings: {
      title: 'सेटिंग्ज',
      appearance: {
        title: 'स्वरूप',
        description: 'अनुप्रयोगाचे स्वरूप सानुकूलित करा.',
      },
      language: {
        label: 'भाषा',
      },
      darkMode: {
        label: 'डार्क मोड',
      },
    },
  },
  es: {
    settings: {
      title: 'Configuración',
      appearance: {
        title: 'Apariencia',
        description: 'Personaliza la apariencia de la aplicación.',
      },
      language: {
        label: 'Idioma',
      },
      darkMode: {
        label: 'Modo oscuro',
      },
    },
  },
  fr: {
    settings: {
      title: 'Paramètres',
      appearance: {
        title: 'Apparence',
        description: 'Personnalisez l\'apparence de l\'application.',
      },
      language: {
        label: 'Langue',
      },
      darkMode: {
        label: 'Mode sombre',
      },
    },
  },
};

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  translations: typeof translations;
  t: (typeof translations)[Language];
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const value = {
    language,
    setLanguage,
    translations,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
