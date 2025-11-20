import { useState } from 'react';
import type { Link } from '../../contexts/linksContext';
import useLinksContext from '../../hooks/useLinksContext';
import Input from '../input';

export default function LinkComponent({ link }: { link: Link }) {
  const { removeLink } = useLinksContext();
  const [copied, setCopied] = useState(false);

  function copyLink(url: string) {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="bg-white border-2 border-[#808080] p-3 mb-2 shadow-[1px_1px_2px_rgba(0,0,0,0.2)]">
      <h3 className="text-sm font-semibold text-gray-800 mb-2 truncate">
        {link.title}
      </h3>
      <div className="flex gap-2 items-center">
        <Input disabled value={link.url} />
        <div className="flex gap-1">
          <button
            className="px-2 py-1 bg-linear-to-b from-[#E8E8E8] to-[#D4D0C8] border-2 border-[#808080] shadow-[1px_1px_2px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.5)] hover:from-[#F0F0F0] hover:to-[#E0E0E0] active:shadow-[inset_1px_1px_2px_rgba(0,0,0,0.2)] active:border-[#606060] text-xs text-red-600 font-semibold"
            onClick={() => removeLink(link.id)}
            title="Delete"
          >
            ✕
          </button>
          <button
            className={`w-[30px] aspect-square flex items-center justify-center px-2 py-1 border-2 shadow-[1px_1px_2px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.5)] active:shadow-[inset_1px_1px_2px_rgba(0,0,0,0.2)] active:border-[#606060] text-xs font-semibold ${'bg-linear-to-b from-[#E8E8E8] to-[#D4D0C8] border-[#808080] text-gray-800 hover:from-[#F0F0F0] hover:to-[#E0E0E0]'}`}
            onClick={() => copyLink(link.url)}
            title={copied ? 'Copied!' : 'Copy'}
          >
            {copied ? '✓' : '📋'}
          </button>
        </div>
      </div>
    </div>
  );
}
