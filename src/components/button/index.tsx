import React from 'react';

export default function Button({
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { children, ...rest } = props;
  return (
    <button
      {...rest}
      className="w-full bg-linear-to-b from-[#E8E8E8] to-[#D4D0C8] border-2 border-[#808080] text-gray-800 font-semibold py-2 px-4 shadow-[1px_1px_2px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.5)] hover:from-[#F0F0F0] hover:to-[#E0E0E0] active:shadow-[inset_1px_1px_2px_rgba(0,0,0,0.2)] active:border-[#606060] text-sm"
    >
      {children}
    </button>
  );
}
