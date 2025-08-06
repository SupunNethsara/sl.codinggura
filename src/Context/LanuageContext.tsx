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

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}