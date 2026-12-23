import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Shirt } from 'lucide-react';
import { EmptyState } from '@/src/components/common/EmptyState';
import { Pagination } from '@/src/components/common/Pagination';
import { ProductCard } from '@/src/components/product/ProductCard';
import { useStore } from '@/src/context/StoreContext';
import { MAIN_CATEGORIES } from '@/src/data/categories';

const ITEMS_PER_PAGE = 12;

export const SportCategoryPage: React.FC = () => {
  const { sportSlug = '' } = useParams();
  const { sports, products } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [page, setPage] = useState(1);

  const sport = sports.find((s) => s.slug === sportSlug);

  const sportProducts = useMemo(() => {
    const base = products.filter((p) => p.sportSlug === sportSlug);
    const catFiltered = selectedCategory
      ? base.filter((p) => p.category === selectedCategory)
      : base;

    const sorted = [...catFiltered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return sorted;
  }, [products, sportSlug, selectedCategory, sortBy]);

  const totalPages = Math.max(1, Math.ceil(sportProducts.length / ITEMS_PER_PAGE));
  const paginated = sportProducts.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  if (!sport) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <EmptyState
          title="Sport Category Not Found"
          description="We could not locate that sport discipline. Browse our complete directory of 28 sports."
          actionLabel="View All Sports"
          actionTo="/sports"
        />
      </div>
    );
  }

  return (
    <div className="bg-[#F4F6F8] min-h-screen">
      {/* Sport-Specific Banner */}
      <section className="relative bg-[#171717] text-white overflow-hidden border-b border-[#B5122B]/40">
        {sport.heroPhoto && (
          <>
            <img
              src={sport.heroPhoto}
              alt={sport.name}
              width={1200}
              height={400}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/85 to-[#171717]/50" />
          </>
        )}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 82% 30%, rgba(181, 18, 43, 0.28) 0%, transparent 55%)',
          }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <Link
            to="/sports"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E5E5E5]/80 hover:text-[#E85D75] mb-5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All 28 Sports
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#E85D75] mb-2">
                {sport.name} Collection · INR (₹)
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display uppercase text-balance mb-3">
                {sport.bannerTitle}
              </h1>
              <p className="text-sm sm:text-base text-[#E5E5E5]/85 leading-relaxed">
                {sport.bannerSubtitle}
              </p>
            </div>
            <Link
              to={`/custom-sportswear?sport=${encodeURIComponent(sport.name)}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-xl hover:bg-[#800D22] shadow-[0_12px_28px_rgba(181,18,43,0.28)] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
            >
              <Shirt className="w-4 h-4" />
              Custom {sport.name} Kits
            </Link>
          </div>
        </div>
      </section>

      {/* Subcategory Filter Bar & Product Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E5E5] mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('');
                setPage(1);
              }}
              className={`px-3.5 py-2 text-xs font-bold uppercase rounded-lg border transition-colors whitespace-nowrap ${
                selectedCategory === ''
                  ? 'bg-[#B5122B] text-white border-[#B5122B]'
                  : 'bg-[#FFFFFF] text-[#171717] border-[#E5E5E5] hover:border-[#B5122B]'
              }`}
            >
              All {sport.name}
            </button>
            {MAIN_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setPage(1);
                }}
                className={`px-3.5 py-2 text-xs font-bold uppercase rounded-lg border transition-colors whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[#171717] text-white border-[#171717]'
                    : 'bg-[#FFFFFF] text-[#171717] border-[#E5E5E5] hover:border-[#B5122B]'
                }`}
              >
                {cat.id}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="text-xs font-semibold text-[#777777] tabular-nums">
              {sportProducts.length} products
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="h-9 px-3 text-xs font-semibold bg-[#FFFFFF] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High (₹)</option>
              <option value="price-desc">Price: High to Low (₹)</option>
              <option value="rating">Best Rated</option>
            </select>
          </div>
        </div>

        {paginated.length === 0 ? (
          <EmptyState
            title={`No ${selectedCategory} items in ${sport.name}`}
            description="Try viewing all categories in this sport or browse our complete catalog."
            actionLabel={`Show All ${sport.name} Products`}
            onAction={() => setSelectedCategory('')}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {paginated.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
};
