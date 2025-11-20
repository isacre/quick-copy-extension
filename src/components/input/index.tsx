import React from 'react';

export default function Input({
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  ref?: React.RefObject<HTMLInputElement | null>;
}) {
  const { ref, ...rest } = props;
  return (
    <input
      {...rest}
      ref={ref}
      className="w-full px-3 py-2 bg-white border-2 border-[#A0A0A0] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.1)] focus:outline-none focus:border-[#0078D4] text-sm text-gray-800 placeholder:text-gray-500"
    />
  );
}
