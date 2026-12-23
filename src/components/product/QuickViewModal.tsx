import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag, Star, X } from 'lucide-react';
import { ProductImage } from '@/src/components/common/ProductImage';
import { useStore } from '@/src/context/StoreContext';
import { formatINR } from '@/src/utils/currency';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, closeQuickView, addToCart, toggleWishlist, isInWishlist } = useStore();
  const [size, setSize] = useState('');
  const [colorIdx, setColorIdx] = useState(0);

  useEffect(() => {
    if (quickViewProduct) {
      setSize(quickViewProduct.sizes[0] || 'Standard');
      setColorIdx(0);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const activeColor = quickViewProduct.colors[colorIdx] || quickViewProduct.colors[0];
  const activePrice = quickViewProduct.discountPrice ?? quickViewProduct.price;
  const hasDiscount =
    typeof quickViewProduct.discountPrice === 'number' &&
    quickViewProduct.discountPrice < quickViewProduct.price;
  const wished = isInWishlist(quickViewProduct.id);

  const previewUrl = quickViewProduct.image || '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={quickViewProduct.name}
    >
      <div
        className="fixed inset-0 bg-[#171717]/75 backdrop-blur-xs"
        onClick={closeQuickView}
      />
      <div className="relative z-10 w-full max-w-[min(48rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto bg-[#FFFFFF] rounded-[22px] border border-[#E5E5E5] shadow-[0_24px_55px_rgba(23,23,23,0.22)] grid grid-cols-1 md:grid-cols-2 animate-fade-up">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-[8px] bg-[#171717] text-white flex items-center justify-center hover:bg-[#B5122B] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="bg-[#F4F6F8] aspect-[4/3] md:aspect-auto md:h-full flex items-center justify-center p-4">
          <ProductImage
            src={previewUrl}
            alt={quickViewProduct.imageAlt || quickViewProduct.name}
            visualType={quickViewProduct.visualType}
            primaryHex={activeColor?.hex}
            accentHex={activeColor?.accentHex}
            brand={quickViewProduct.brand}
            sport={quickViewProduct.sport}
            specLabel={Object.values(quickViewProduct.specs)[0] || quickViewProduct.sku}
            fit="contain"
            priority
          />
        </div>

        <div className="p-4 sm:p-7 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
              {quickViewProduct.sport} · {quickViewProduct.category} ·{' '}
              <span className="font-mono">{quickViewProduct.sku}</span>
            </div>
            <h2 className="text-2xl font-bold text-[#171717] font-display uppercase leading-tight">
              {quickViewProduct.name}
            </h2>
            <div className="flex items-center gap-3 text-xs text-[#777777]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#171717] tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#E5A12A] text-[#E5A12A]" />
                {quickViewProduct.rating.toFixed(1)}
              </span>
              <span>·</span>
              <span>{quickViewProduct.brand}</span>
              <span>·</span>
              <span className={quickViewProduct.inStock ? 'text-[#218653] font-semibold' : 'text-[#B5122B] font-semibold'}>
                {quickViewProduct.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <div className="flex items-baseline gap-2.5 tabular-nums pt-1">
              <span className="text-2xl font-bold text-[#171717]">
                {formatINR(activePrice)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-[#777777] line-through">
                  {formatINR(quickViewProduct.price)}
                </span>
              )}
            </div>

            <p className="text-xs text-[#414141] leading-relaxed">
              {quickViewProduct.description}
            </p>

            {/* Colorways */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#777777] mb-1.5">
                Color: <span className="text-[#171717]">{activeColor?.name}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickViewProduct.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColorIdx(idx)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-[8px] border transition-colors ${
                      colorIdx === idx
                        ? 'border-[#B5122B] bg-[#FCE8EC] text-[#800D22] font-semibold'
                        : 'border-[#E5E5E5] text-[#414141] hover:border-[#171717]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-[#E5E5E5]"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#777777] mb-1.5">
                Size: <span className="text-[#171717]">{size}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickViewProduct.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSize(sz)}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-[8px] border transition-colors ${
                      size === sz
                        ? 'bg-[#171717] text-white border-[#171717]'
                        : 'bg-white text-[#171717] border-[#E5E5E5] hover:border-[#B5122B]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E5E5] space-y-2.5">
            <div className="flex gap-2">
              <button
                type="button"
                disabled={!quickViewProduct.inStock}
                onClick={() => {
                  addToCart(quickViewProduct, {
                    size,
                    color: activeColor,
                    quantity: 1,
                    openDrawer: true,
                  });
                  closeQuickView();
                }}
                className="flex-1 h-11 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-[8px] hover:bg-[#800D22] disabled:bg-neutral-300 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct)}
                aria-label="Toggle wishlist"
                className={`w-11 h-11 rounded-[8px] border flex items-center justify-center transition-colors ${
                  wished
                    ? 'bg-[#B5122B] text-white border-[#B5122B]'
                    : 'border-[#E5E5E5] text-[#171717] hover:border-[#B5122B]'
                }`}
              >
                <Heart className="w-4 h-4" fill={wished ? 'currentColor' : 'none'} />
              </button>
            </div>

            <Link
              to={`/products/${quickViewProduct.id}`}
              onClick={closeQuickView}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-[#171717] hover:text-[#B5122B] transition-colors"
            >
              View Full Product Specifications
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
