import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { EmptyState } from '@/src/components/common/EmptyState';
import { Pagination } from '@/src/components/common/Pagination';
import { FilterSidebar, FilterState } from '@/src/components/product/FilterSidebar';
import { ProductCard } from '@/src/components/product/ProductCard';
import { useStore } from '@/src/context/StoreContext';

const ITEMS_PER_PAGE = 12;

const DEFAULT_FILTERS: FilterState = {
  sport: '',
  category: '',
  audience: '',
  brand: '',
  size: '',
  color: '',
  maxPrice: 30000,
  minRating: 0,
  inStockOnly: false,
};

export const ProductsPage: React.FC = () => {
  const { products, sports } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [sortBy, setSortBy] = useState('popular');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    sport: searchParams.get('sport') || '',
    category: searchParams.get('category') || '',
    audience: searchParams.get('audience') || '',
  });

  useEffect(() => {
    const q = searchParams.get('q') || '';
    const cat = searchParams.get('category') || '';
    const sp = searchParams.get('sport') || '';
    const aud = searchParams.get('audience') || '';
    setSearchQuery(q);
    setFilters((prev) => ({
      ...prev,
      category: cat || prev.category,
      sport: sp || prev.sport,
      audience: aud || prev.audience,
    }));
    setPage(1);
  }, [searchParams]);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileFiltersOpen]);

  const availableSizes = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set).slice(0, 24);
  }, [products]);

  const availableColors = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.colors.forEach((c) => set.add(c.name)));
    return Array.from(set).slice(0, 24);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (filters.sport && p.sportSlug !== filters.sport) return false;
      if (filters.category && p.category !== filters.category) return false;
      if (filters.audience && p.audience !== filters.audience) return false;
      if (filters.brand && p.brand !== filters.brand) return false;
      if (filters.size && !p.sizes.includes(filters.size)) return false;
      if (filters.color && !p.colors.some((c) => c.name === filters.color)) return false;
      const effectivePrice = p.discountPrice ?? p.price;
      if (effectivePrice > filters.maxPrice) return false;
      if (p.rating < filters.minRating) return false;
      if (filters.inStockOnly && !p.inStock) return false;

      if (q) {
        const hay = `${p.name} ${p.sport} ${p.brand} ${p.category} ${p.subcategory} ${p.sku} ${p.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
        break;
      case 'price-desc':
        sorted.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
        break;
      case 'new':
        sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        sorted.sort((a, b) => {
          const da = a.discountPrice ? (a.price - a.discountPrice) / a.price : 0;
          const db = b.discountPrice ? (b.price - b.discountPrice) / b.price : 0;
          return db - da;
        });
        break;
      case 'popular':
      default:
        sorted.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return sorted;
  }, [products, filters, searchQuery, sortBy]);

  const activeSportName = sports.find((s) => s.slug === filters.sport)?.name;

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const paginated = filteredProducts.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setSearchQuery('');
    setSearchParams({});
    setPage(1);
  };

  return (
    <div className="bg-[#F4F6F8] min-h-screen">
      {/* Category Header */}
      <div className="relative bg-[#171717] text-white border-b border-[#292929] overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 82% 20%, rgba(181, 18, 43, 0.24) 0%, transparent 55%)',
          }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#E5E5E5]/70 flex items-center gap-2 mb-3">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#E85D75] font-semibold">
              {activeSportName || filters.category || 'All Products'}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#E85D75] mb-1">
                Complete Storefront Inventory · INR (₹)
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display uppercase">
                {activeSportName
                  ? `${activeSportName} Gear & Apparel`
                  : filters.category
                  ? `${filters.category} Collection`
                  : 'All Sportswear & Equipment'}
              </h1>
              <p className="text-sm text-[#E5E5E5]/80 mt-2 max-w-2xl">
                Filter across {products.length} sport-specific jerseys, competition equipment, footwear, protective hardware, and accessories.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <div className="relative w-full sm:w-72 min-w-0">
                <Search className="w-4 h-4 text-[#E5E5E5]/60 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search name, sport, brand, SKU..."
                  className="w-full h-10 pl-9 pr-3 text-sm bg-[#292929] border border-white/15 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#B5122B]"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
                aria-label="Sort products"
                className="flex-1 sm:flex-initial min-w-0 h-10 px-3 text-sm bg-[#292929] border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#B5122B]"
              >
                <option value="popular">Sort: Popularity</option>
                <option value="price-asc">Price: Low to High (₹)</option>
                <option value="price-desc">Price: High to Low (₹)</option>
                <option value="new">New Arrivals</option>
                <option value="rating">Best Rated</option>
                <option value="discount">Biggest Discount</option>
              </select>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 h-10 px-4 text-sm font-bold bg-[#B5122B] hover:bg-[#800D22] rounded-lg text-white transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto rounded-2xl">
            <FilterSidebar
              filters={filters}
              onChange={(next) => {
                setFilters(next);
                setPage(1);
              }}
              onReset={handleReset}
              availableSizes={availableSizes}
              availableColors={availableColors}
            />
          </div>

          <div className="lg:col-span-9 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#777777] mb-5 tabular-nums bg-[#FFFFFF] border border-[#E5E5E5] rounded-xl px-4 py-3 shadow-[0_2px_10px_rgba(23,23,23,0.03)]">
              <span className="font-medium">
                Showing <strong className="text-[#171717]">{paginated.length}</strong> of{' '}
                <strong className="text-[#171717]">{filteredProducts.length}</strong> matching products
              </span>
              {(filters.sport || filters.category || filters.audience || filters.brand || searchQuery) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-[#B5122B] font-bold uppercase tracking-wider hover:text-[#800D22] hover:underline"
                >
                  Clear active filters
                </button>
              )}
            </div>

            {paginated.length === 0 ? (
              <EmptyState
                title="No matching products found"
                description="Adjust your price ceiling, sport selection, or search keywords to explore more items."
                actionLabel="Reset All Filters"
                onAction={handleReset}
              />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {paginated.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={(p) => {
                    setPage(p);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#171717]/60 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-[min(22rem,92vw)] bg-[#F4F6F8] h-[100dvh] overflow-y-auto p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold uppercase text-[#171717]">Filters</span>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-lg text-[#171717] hover:text-[#B5122B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              onChange={(next) => {
                setFilters(next);
                setPage(1);
              }}
              onReset={handleReset}
              availableSizes={availableSizes}
              availableColors={availableColors}
            />
          </div>
        </div>
      )}
    </div>
  );
};
