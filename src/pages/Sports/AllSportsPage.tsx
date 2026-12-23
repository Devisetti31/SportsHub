import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { Tilt3DCard } from '@/src/components/common/Tilt3DCard';
import { useStore } from '@/src/context/StoreContext';

export const AllSportsPage: React.FC = () => {
  const { sports, products } = useStore();
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'featured'>('all');

  const productCountBySport = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of products) {
      map[p.sportSlug] = (map[p.sportSlug] || 0) + 1;
    }
    return map;
  }, [products]);

  const filteredSports = useMemo(() => {
    return sports.filter((s) => {
      if (filterMode === 'featured' && !s.featured) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        s.name.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q) ||
        s.subcategories.some((sub) => sub.toLowerCase().includes(q))
      );
    });
  }, [sports, filterMode, query]);

  return (
    <div className="bg-[#FAF9F7] min-h-screen">
      <div className="relative bg-[#171717] text-white border-b border-[#292929] overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 80% 25%, rgba(181, 18, 43, 0.25) 0%, transparent 55%)',
          }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#E85D75] mb-1">
              Complete Multi-Sport Directory
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display uppercase">
              All 28 Sports Categories
            </h1>
            <p className="text-sm sm:text-base text-[#E5E5E5]/80 mt-2 max-w-2xl">
              Every discipline features dedicated sportswear, competition equipment, protective gear, footwear, and accessories.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="relative w-full sm:w-auto">
              <Search className="w-4 h-4 text-[#E5E5E5]/60 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter 28 sports..."
                className="w-full sm:w-56 h-10 pl-9 pr-3 text-sm bg-[#292929] border border-white/15 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#B5122B]"
              />
            </div>
            <div className="flex items-center p-1 bg-[#292929] border border-white/15 rounded-lg">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`px-3 py-1.5 text-xs font-bold uppercase rounded-md transition-colors whitespace-nowrap ${
                  filterMode === 'all' ? 'bg-[#B5122B] text-white' : 'text-[#E5E5E5] hover:text-white'
                }`}
              >
                All ({sports.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('featured')}
                className={`px-3 py-1.5 text-xs font-bold uppercase rounded-md transition-colors whitespace-nowrap ${
                  filterMode === 'featured' ? 'bg-[#B5122B] text-white' : 'text-[#E5E5E5] hover:text-white'
                }`}
              >
                Major Sports
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSports.map((sport) => {
            const count = productCountBySport[sport.slug] || 0;
            return (
              <Tilt3DCard key={sport.id} intensity={6}>
                <Link
                  to={`/sports/${sport.slug}`}
                  className="product-card group bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl overflow-hidden flex flex-col h-full"
                >
                  {sport.heroPhoto ? (
                    <div className="aspect-[16/9] bg-[#171717] overflow-hidden relative">
                      <img
                        src={sport.heroPhoto}
                        alt={`${sport.name} sports gear and athlete photography`}
                        width={400}
                        height={225}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="product-image w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      className="aspect-[16/9] p-5 flex flex-col justify-between relative overflow-hidden bg-[#171717]"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 85% 20%, rgba(181,18,43,0.28) 0%, transparent 60%)',
                      }}
                    >
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#E85D75]">
                        Sport Photography Pending
                      </span>
                      <div>
                        <span className="text-2xl font-extrabold text-white font-display uppercase tracking-wide block">
                          {sport.name}
                        </span>
                        <span className="text-[11px] text-white/65 line-clamp-1 mt-0.5">
                          {sport.subcategories.slice(0, 3).join(' · ')}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h2 className="text-lg font-bold text-[#171717] group-hover:text-[#B5122B] transition-colors">
                        {sport.name}
                      </h2>
                      <span className="px-2.5 py-0.5 text-[11px] font-bold bg-[#FCE8EC] text-[#B5122B] rounded-md tabular-nums shrink-0">
                        {count} items
                      </span>
                    </div>
                    <p className="text-xs text-[#777777] line-clamp-2 mb-4">{sport.shortDesc}</p>
                    <div className="mt-auto pt-3 border-t border-[#E5E5E5] flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#B5122B] group-hover:text-[#800D22]">
                      <span>Explore Collection</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </div>
  );
};
