import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="bg-[#FAF9F7] min-h-[70vh] flex items-center">
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-[#B5122B] mb-2">Error 404</p>
        <h1 className="text-5xl sm:text-6xl font-extrabold text-[#171717] font-display uppercase mb-4">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#777777] mb-8">
          The requested route does not exist. Return to the storefront or explore all 28 sports categories.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] transition-colors"
          >
            Go Home
          </Link>
          <Link
            to="/sports"
            className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#171717] bg-[#FFFFFF] border border-[#E5E5E5] rounded-lg hover:border-[#B5122B] hover:text-[#B5122B] transition-colors"
          >
            All Sports
          </Link>
        </div>
      </div>
    </div>
  );
};
