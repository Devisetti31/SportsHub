import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Pagination } from '@/src/components/common/Pagination';
import { ProductCard } from '@/src/components/product/ProductCard';
import { useStore } from '@/src/context/StoreContext';
import { AudienceType } from '@/src/types/store';

interface AudienceCollectionPageProps {
  audience: AudienceType;
}

const AUDIENCE_META: Record<
  AudienceType,
  {
    title: string;
    subtitle: string;
    highlights: string[];
  }
> = {
  Men: {
    title: "Men's Sportswear & Match Gear",
    subtitle:
      'Match jerseys, compression layers, tracksuits, cleats, and competition hardware engineered for men.',
    highlights: ['All Men', 'Clothing', 'Footwear', 'Equipment', 'Protective Gear', 'Accessories'],
  },
  Women: {
    title: "Women's Sportswear & Performance",
    subtitle:
      'High-impact sports bras, squat-proof leggings, court skorts, running trainers, and yoga essentials.',
    highlights: ['All Women', 'Clothing', 'Footwear', 'Equipment', 'Protective Gear', 'Accessories'],
  },
  Kids: {
    title: "Kids' & Junior Sports Kits",
    subtitle:
      'Age-calibrated football kits, junior cricket bundles, inline skates, doboks, and youth protection.',
    highlights: ['All Kids', 'Team Kits', 'Clothing', 'Footwear', 'Protective Gear'],
  },
  Unisex: {
    title: 'Unisex Training & Equipment',
    subtitle: 'Universal team gear, balls, bags, and gym conditioning hardware.',
    highlights: ['All', 'Equipment', 'Accessories', 'Protective Gear'],
  },
};

export const AudienceCollectionPage: React.FC<AudienceCollectionPageProps> = ({ audience }) => {
  const { products } = useStore();
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [includeUnisex, setIncludeUnisex] = useState(audience !== 'Kids');
  const [page, setPage] = useState(1);

  const meta = AUDIENCE_META[audience];

  const items = useMemo(() => {
    return products.filter((p) => {
      const matchesAud =
        p.audience === audience || (includeUnisex && p.audience === 'Unisex' && p.category !== 'Clothing');
      if (!matchesAud) return false;
      if (selectedCat !== 'All' && !selectedCat.startsWith('All') && p.category !== selectedCat) {
        return false;
      }
      return true;
    });
  }, [products, audience, includeUnisex, selectedCat]);

  const pageSize = 12;
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const paginated = items.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="bg-[#F4F6F8] min-h-screen">
      <section className="relative bg-[#171717] text-white py-14 border-b border-[#B5122B]/40 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 80% 30%, rgba(181, 18, 43, 0.25) 0%, transparent 55%)',
          }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#E85D75] mb-2">
              {audience} Collection · INR (₹)
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display uppercase mb-3">
              {meta.title}
            </h1>
            <p className="text-sm sm:text-base text-[#E5E5E5]/85 leading-relaxed">{meta.subtitle}</p>
          </div>
          <Link
            to="/custom-sportswear"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-xl hover:bg-[#800D22] shadow-[0_12px_28px_rgba(181,18,43,0.28)] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
          >
            Custom {audience} Team Kits
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E5E5] mb-8">
          <div className="flex flex-wrap gap-2">
            {meta.highlights.map((label) => {
              const isAll = label.startsWith('All');
              const active = isAll ? selectedCat === 'All' : selectedCat === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setSelectedCat(isAll ? 'All' : label);
                    setPage(1);
                  }}
                  className={`px-3.5 py-2 text-xs font-bold uppercase rounded-lg border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#B5122B] text-white border-[#B5122B]'
                      : 'bg-[#FFFFFF] text-[#171717] border-[#E5E5E5] hover:border-[#B5122B]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {audience !== 'Kids' && (
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#171717] cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={includeUnisex}
                onChange={(e) => {
                  setIncludeUnisex(e.target.checked);
                  setPage(1);
                }}
                className="w-4 h-4 rounded border-[#E5E5E5] accent-[#B5122B]"
              />
              <span>Include Unisex Equipment &amp; Accessories</span>
            </label>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {paginated.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  );
};
