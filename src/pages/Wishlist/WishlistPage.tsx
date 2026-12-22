import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { EmptyState } from '@/src/components/common/EmptyState';
import { ProductImage } from '@/src/components/common/ProductImage';
import { BRAND_CONFIG } from '@/src/config/brand';
import { useStore } from '@/src/context/StoreContext';
import { formatINR } from '@/src/utils/currency';

export const WishlistPage: React.FC = () => {
  const { products, wishlistIds, toggleWishlist, moveWishlistToCart } = useStore();

  const items = useMemo(
    () => products.filter((p) => wishlistIds.includes(p.id)),
    [products, wishlistIds]
  );

  return (
    <div className="bg-[#FAF9F7] min-h-screen py-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-6 border-b border-[#E5E5E5] mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#B5122B] mb-1">
              Saved Gear · INR (₹)
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#171717] font-display uppercase">
              Saved Wishlist ({items.length})
            </h1>
            <p className="text-xs text-[#777777] mt-1">{BRAND_CONFIG.localStorageNotice}</p>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold uppercase tracking-wider text-[#B5122B] hover:text-[#800D22] hover:underline"
          >
            Browse Catalog
          </Link>
        </div>

        {items.length === 0 ? (
          <EmptyState
            title="No saved items in your wishlist"
            description="Tap the heart icon on any product card or product page to save gear for later."
            actionLabel="Explore Catalog"
            actionTo="/products"
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((product) => {
              const price = product.discountPrice ?? product.price;
              return (
                <div
                  key={product.id}
                  className="product-card bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl overflow-hidden flex flex-col"
                >
                  <Link
                    to={`/products/${product.id}`}
                    className="aspect-[4/3] bg-[#F4F6F8] overflow-hidden block relative"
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
                    />
                    <span
                      className={`absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] font-bold uppercase rounded ${
                        product.inStock ? 'bg-[#218653] text-white' : 'bg-[#B5122B] text-white'
                      }`}
                    >
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </Link>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#B5122B] mb-1">
                      {product.sport} · {product.brand}
                    </span>
                    <Link
                      to={`/products/${product.id}`}
                      className="text-base font-bold text-[#171717] hover:text-[#B5122B] line-clamp-2 mb-2 transition-colors"
                    >
                      {product.name}
                    </Link>
                    <span className="text-base font-extrabold text-[#171717] tabular-nums mb-4">
                      {formatINR(price)}
                    </span>

                    <div className="mt-auto flex items-center gap-2 pt-3 border-t border-[#E5E5E5]">
                      <button
                        type="button"
                        disabled={!product.inStock}
                        onClick={() => moveWishlistToCart(product)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] disabled:bg-neutral-300 transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Move to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product)}
                        aria-label={`Remove ${product.name}`}
                        className="w-9 h-9 border border-[#E5E5E5] rounded-lg flex items-center justify-center text-[#777777] hover:text-[#B5122B] hover:border-[#B5122B] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
