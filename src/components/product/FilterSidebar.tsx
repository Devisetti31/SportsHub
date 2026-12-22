import React from 'react';
import { RotateCcw } from 'lucide-react';
import { MAIN_CATEGORIES } from '@/src/data/categories';
import { BRANDS_DATA } from '@/src/data/brands';
import { useStore } from '@/src/context/StoreContext';
import { formatINR } from '@/src/utils/currency';

export interface FilterState {
  sport: string;
  category: string;
  audience: string;
  brand: string;
  size: string;
  color: string;
  maxPrice: number;
  minRating: number;
  inStockOnly: boolean;
}

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  availableSizes: string[];
  availableColors: string[];
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onChange,
  onReset,
  availableSizes,
  availableColors,
}) => {
  const { sports } = useStore();

  const update = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <aside className="space-y-6 bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-5 shadow-[0_8px_28px_rgba(23,23,23,0.05)]">
      <div className="flex items-center justify-between pb-3.5 border-b border-[#E5E5E5]">
        <h2 className="text-lg font-bold tracking-tight text-[#171717] font-display uppercase">
          Filter Catalog
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#777777] hover:text-[#B5122B] transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Sport */}
      <div>
        <label
          htmlFor="filter-sport"
          className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-2"
        >
          Sport
        </label>
        <select
          id="filter-sport"
          value={filters.sport}
          onChange={(e) => update('sport', e.target.value)}
          className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
        >
          <option value="">All 28 Sports</option>
          {sports.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Category */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#414141] mb-2">
          Product Category
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => update('category', '')}
            className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              filters.category === ''
                ? 'bg-[#171717] text-white border-[#171717]'
                : 'bg-[#FFFFFF] text-[#171717] border-[#E5E5E5] hover:border-[#B5122B] hover:text-[#B5122B]'
            }`}
          >
            All
          </button>
          {MAIN_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => update('category', cat.id)}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                filters.category === cat.id
                  ? 'bg-[#171717] text-white border-[#171717]'
                  : 'bg-[#FFFFFF] text-[#171717] border-[#E5E5E5] hover:border-[#B5122B] hover:text-[#B5122B]'
              }`}
            >
              {cat.id}
            </button>
          ))}
        </div>
      </div>

      {/* Target Audience */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#414141] mb-2">
          Collection
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {['', 'Men', 'Women', 'Kids', 'Unisex'].map((aud) => (
            <button
              key={aud || 'all'}
              type="button"
              onClick={() => update('audience', aud)}
              className={`px-3 py-2 text-xs font-semibold rounded-lg border text-center transition-colors whitespace-nowrap shrink-0 ${
                filters.audience === aud
                  ? 'bg-[#B5122B] text-white border-[#B5122B]'
                  : 'bg-[#FFFFFF] text-[#171717] border-[#E5E5E5] hover:border-[#B5122B] hover:text-[#B5122B]'
              }`}
            >
              {aud || 'All'}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <label
          htmlFor="filter-brand"
          className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-2"
        >
          Brand Line
        </label>
        <select
          id="filter-brand"
          value={filters.brand}
          onChange={(e) => update('brand', e.target.value)}
          className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
        >
          <option value="">All Brands</option>
          {BRANDS_DATA.map((b) => (
            <option key={b.id} value={b.name}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      {/* Size */}
      {availableSizes.length > 0 && (
        <div>
          <label
            htmlFor="filter-size"
            className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-2"
          >
            Size / Spec
          </label>
          <select
            id="filter-size"
            value={filters.size}
            onChange={(e) => update('size', e.target.value)}
            className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
          >
            <option value="">Any Size</option>
            {availableSizes.map((sz) => (
              <option key={sz} value={sz}>
                {sz}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Color */}
      {availableColors.length > 0 && (
        <div>
          <label
            htmlFor="filter-color"
            className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-2"
          >
            Colorway
          </label>
          <select
            id="filter-color"
            value={filters.color}
            onChange={(e) => update('color', e.target.value)}
            className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
          >
            <option value="">Any Color</option>
            {availableColors.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Price Ceiling in INR */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#414141] mb-2">
          <span>Max Price</span>
          <span className="tabular-nums text-[#B5122B]">{formatINR(filters.maxPrice)}</span>
        </div>
        <input
          type="range"
          min={500}
          max={30000}
          step={500}
          value={filters.maxPrice}
          onChange={(e) => update('maxPrice', Number(e.target.value))}
          className="w-full accent-[#B5122B]"
        />
        <div className="flex justify-between text-[11px] text-[#777777] tabular-nums mt-1">
          <span>{formatINR(500)}</span>
          <span>{formatINR(30000)}</span>
        </div>
      </div>

      {/* Rating & Stock */}
      <div className="space-y-3 pt-3 border-t border-[#E5E5E5]">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#414141] mb-2">
            Minimum Rating
          </p>
          <div className="flex gap-1.5">
            {[0, 4, 4.5, 4.8].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => update('minRating', r)}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border tabular-nums transition-colors ${
                  filters.minRating === r
                    ? 'bg-[#171717] text-white border-[#171717]'
                    : 'bg-[#FFFFFF] text-[#171717] border-[#E5E5E5] hover:border-[#B5122B]'
                }`}
              >
                {r === 0 ? 'All' : `${r}+`}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-2.5 cursor-pointer text-sm text-[#171717] pt-1">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => update('inStockOnly', e.target.checked)}
            className="w-4 h-4 rounded border-[#E5E5E5] accent-[#B5122B]"
          />
          <span>In stock items only</span>
        </label>
      </div>
    </aside>
  );
};
