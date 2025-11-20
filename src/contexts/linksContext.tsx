import { v4 as uuidv4 } from 'uuid';
import { useState, useMemo, useEffect } from 'react';
import { createContext } from 'react';

export interface Link {
  id: string;
  url: string;
  title: string;
}

type LinksContextType = {
  links: Link[];
  addLink: (link: Omit<Link, 'id'>) => void;
  removeLink: (id: string) => void;
  filterLinks: (query: string) => void;
};

export const LinksContext = createContext<LinksContextType>({
  links: [],
  addLink: () => {},
  removeLink: () => {},
  filterLinks: () => {},
});

const STORAGE_KEY = 'quickCopyLinks';

export const LinksProvider = ({ children }: { children: React.ReactNode }) => {
  const [allLinks, setAllLinks] = useState<Link[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  // Carregar links do chrome.storage.local quando o componente montar
  useEffect(() => {
    const chromeStorage = (globalThis as any).chrome?.storage?.local;
    if (chromeStorage) {
      chromeStorage.get([STORAGE_KEY], (result: { [key: string]: Link[] }) => {
        const savedLinks = result[STORAGE_KEY] || [];
        setAllLinks(savedLinks);
        setIsLoaded(true);
      });
    } else {
      // Fallback para desenvolvimento (sem extensão)
      const savedLinks = localStorage.getItem(STORAGE_KEY);
      if (savedLinks) {
        setAllLinks(JSON.parse(savedLinks));
      }
      setIsLoaded(true);
    }
  }, []);

  // Salvar links no chrome.storage.local sempre que houver mudanças
  useEffect(() => {
    if (!isLoaded) return;

    const chromeStorage = (globalThis as any).chrome?.storage?.local;
    if (chromeStorage) {
      chromeStorage.set({ [STORAGE_KEY]: allLinks });
    } else {
      // Fallback para desenvolvimento
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allLinks));
    }
  }, [allLinks, isLoaded]);

  const links = useMemo(() => {
    if (!searchQuery.trim()) {
      return allLinks;
    }
    return allLinks.filter((link) =>
      link.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [allLinks, searchQuery]);

  function addLink(link: Omit<Link, 'id'>) {
    const newLink = { ...link, id: uuidv4() };
    setAllLinks([...allLinks, newLink]);
  }

  function removeLink(id: string) {
    setAllLinks(allLinks.filter((link) => link.id !== id));
  }

  function filterLinks(query: string) {
    setSearchQuery(query);
  }

  return (
    <LinksContext.Provider value={{ links, addLink, removeLink, filterLinks }}>
      {children}
    </LinksContext.Provider>
  );
};
