import React from 'react';
import { PillProps } from '@/interfaces';

const Pill: React.FC<PillProps> = ({ label, isActive = false, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center px-4 py-2 rounded-full text-sm font-medium
        transition-all duration-200 ease-in-out
        border border-gray-300 hover:border-blue-500
        ${
          isActive
            ? 'bg-blue-600 text-white border-blue-600 shadow-md'
            : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600'
        }
      `}
    >
      {label}
    </button>
  );
};

export default Pill;