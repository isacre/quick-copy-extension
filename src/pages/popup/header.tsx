import { useState } from 'react';
import useDebounce from '../../hooks/useDebounce';
import useLinksContext from '../../hooks/useLinksContext';

export default function Header() {
  const [Search, setSearch] = useState('');
  const { filterLinks } = useLinksContext();
  useDebounce(() => filterLinks(Search), 100, [Search]);

  return (
    <div className="bg-linear-to-b from-[#5D8AA8] to-[#4A7A9A] p-3 border-b-2 border-[#2C5F7C] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)]">
      <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2 drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]">
        <span className="text-2xl">📎</span>
        Quick Copy
      </h2>
      <div>
        <input
          type="text"
          placeholder="Search links..."
          className="w-full px-3 py-2 bg-white border-2 border-[#A0A0A0] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.1)] focus:outline-none focus:border-[#0078D4] text-sm text-gray-800 placeholder:text-gray-500"
          value={Search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </div>
  );
}
