import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { ProductImage } from '@/src/components/common/ProductImage';
import { useStore } from '@/src/context/StoreContext';
import { Product } from '@/src/types/store';
import { formatINR } from '@/src/utils/currency';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist, openQuickView } = useStore();
  const wished = isInWishlist(product.id);
  const activePrice = product.discountPrice ?? product.price;
  const hasDiscount =
    typeof product.discountPrice === 'number' && product.discountPrice < product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.price - activePrice) / product.price) * 100)
    : 0;

  return (
    <article className="product-card group flex flex-col bg-[#FFFFFF] border border-[#E5E5E5] rounded-[14px] overflow-hidden shadow-[0_14px_35px_rgba(23,23,23,0.08)] hover:border-[#B5122B]/50">
      <div className="relative aspect-[4/3] bg-[#FFFFFF] border-b border-[#E5E5E5]/70 p-2 overflow-hidden">
        <Link
          to={`/products/${product.id}`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-[#B5122B]"
        >
          <ProductImage
            src={product.image}
            alt={product.imageAlt || product.name}
            visualType={product.visualType}
            primaryHex={product.colors[0]?.hex}
            accentHex={product.colors[0]?.accentHex}
            brand={product.brand}
            sport={product.sport}
            specLabel={Object.values(product.specs)[0] || product.sku}
            fit="contain"
            className="product-image"
          />
        </Link>

        {/* Quick Actions */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 z-10">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={
              wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`
            }
            className={`w-9 h-9 rounded-[8px] flex items-center justify-center border transition-all duration-200 ${
              wished
                ? 'bg-[#B5122B] text-white border-[#B5122B]'
                : 'bg-[#FFFFFF]/95 text-[#171717] border-[#E5E5E5] hover:border-[#B5122B] hover:text-[#B5122B]'
            }`}
          >
            <Heart className="w-4 h-4" fill={wished ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 rounded-[8px] flex items-center justify-center border bg-[#FFFFFF]/95 text-[#171717] border-[#E5E5E5] hover:bg-[#171717] hover:text-white hover:border-[#171717] transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4 sm:p-5">
        {/* Unboxed metadata row with typographic separators */}
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#777777] mb-1.5">
          <span className="truncate">
            {product.sport} · {product.category}
          </span>
          {!product.inStock && (
            <span className="text-[#B5122B] font-bold shrink-0">Out of Stock</span>
          )}
        </div>

        <Link
          to={`/products/${product.id}`}
          className="text-[15px] font-semibold text-[#171717] leading-snug line-clamp-2 hover:text-[#B5122B] transition-colors mb-2"
        >
          {product.name}
        </Link>

        {/* Rating, Reviews & Color/Size Indicators */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#777777] mb-3">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[#171717] font-semibold tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#E5A12A] text-[#E5A12A]" />
              {product.rating.toFixed(1)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{product.reviewCount}</span>
            <span aria-hidden="true">·</span>
            <span>{product.audience}</span>
          </div>

          {product.colors.length > 0 && (
            <div className="flex items-center gap-1 shrink-0" aria-label="Available colors">
              {product.colors.slice(0, 3).map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="w-3 h-3 rounded-full border border-[#E5E5E5]"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mt-auto pt-3 border-t border-[#E5E5E5] flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums min-w-0">
            <span className="text-[15px] sm:text-[16px] font-bold text-[#171717]">
              {formatINR(activePrice)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-xs text-[#777777] line-through">
                  {formatINR(product.price)}
                </span>
                <span className="text-xs font-bold text-[#D7263D]">
                  -{discountPct}%
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-[8px] hover:bg-[#800D22] disabled:bg-neutral-300 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </article>
  );
};
