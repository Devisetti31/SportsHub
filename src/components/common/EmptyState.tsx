import React from 'react';
import { Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 bg-white border border-[#E5E5E5] rounded-[14px]">
      <div className="w-12 h-12 rounded-[8px] bg-[#FCE8EC] flex items-center justify-center text-[#B5122B] mb-4">
        <SearchX className="w-6 h-6" strokeWidth={1.75} />
      </div>
      <h3 className="text-lg font-bold text-[#171717] mb-1.5">{title}</h3>
      <p className="text-sm text-[#777777] max-w-md mb-6">{description}</p>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="px-5 py-2.5 text-sm font-bold text-white bg-[#B5122B] rounded-[8px] hover:bg-[#800D22] transition-colors whitespace-nowrap shrink-0"
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="px-5 py-2.5 text-sm font-bold text-white bg-[#B5122B] rounded-[8px] hover:bg-[#800D22] transition-colors whitespace-nowrap shrink-0"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
