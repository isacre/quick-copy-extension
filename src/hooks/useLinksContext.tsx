import { LinksContext } from '../contexts/linksContext';
import { useContext } from 'react';
export default function useLinksContext() {
  return useContext(LinksContext);
}
