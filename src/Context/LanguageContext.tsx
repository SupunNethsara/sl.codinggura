import { createContext, useState, useContext, type ReactNode } from "react";
interface LanguageContextType {
  isSinhala: boolean;
  toggleLanguage: () => void;
}
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [isSinhala, setIsSinhala] = useState<boolean>(false);

  const toggleLanguage = () => {
    setIsSinhala(!isSinhala);
  };

  return (
    <LanguageContext.Provider value={{ isSinhala, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

// This is a custom hook, not a component, so it's okay to export it alongside components
// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
