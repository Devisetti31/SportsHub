import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Heart, Minus, Plus, ShoppingBag, Star, Users, ZoomIn } from 'lucide-react';
import { EmptyState } from '@/src/components/common/EmptyState';
import { ProductImage } from '@/src/components/common/ProductImage';
import { ProductCard } from '@/src/components/product/ProductCard';
import { BRAND_CONFIG } from '@/src/config/brand';
import { useStore } from '@/src/context/StoreContext';
import { formatINR } from '@/src/utils/currency';

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, isInWishlist } = useStore();

  const product = useMemo(
    () => products.find((p) => String(p.id) === id || p.slug === id),
    [products, id]
  );

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColorIdx, setSelectedColorIdx] = useState<number>(0);
  const [activeThumbIdx, setActiveThumbIdx] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || 'Standard');
      setSelectedColorIdx(0);
      setActiveThumbIdx(0);
      setQuantity(1);
      setIsZoomed(false);
    }
  }, [product]);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const list: { label: string; url: string }[] = [];
    if (product.image) {
      list.push({ label: 'Primary Studio View', url: product.image });
    }
    if (product.photoPreview) {
      list.push({ label: 'Product Angle', url: product.photoPreview });
    }
    return list;
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.sportSlug === product.sportSlug && p.id !== product.id)
      .slice(0, 4);
  }, [products, product]);

  const bundleItems = useMemo(() => {
    if (!product) return [];
    const companion =
      products.find(
        (p) => p.sportSlug === product.sportSlug && p.id !== product.id && p.category !== product.category
      ) || products.find((p) => p.id !== product.id && p.category === 'Accessories');
    return companion ? [product, companion] : [product];
  }, [products, product]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <EmptyState
          title="Product Not Found"
          description="The requested item could not be found in our catalog."
          actionLabel="Browse Catalog"
          actionTo="/products"
        />
      </div>
    );
  }

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const activePrice = product.discountPrice ?? product.price;
  const hasDiscount =
    typeof product.discountPrice === 'number' && product.discountPrice < product.price;
  const wished = isInWishlist(product.id);
  const currentMainImage = galleryImages[activeThumbIdx]?.url || product.image;

  const bundleTotal = bundleItems.reduce((sum, item) => sum + (item.discountPrice ?? item.price), 0);

  return (
    <div className="bg-[#FAF9F7] min-h-screen py-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#777777] flex flex-wrap items-center gap-x-2 gap-y-1 mb-6 min-w-0">
          <Link to="/" className="hover:text-[#B5122B] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to={`/sports/${product.sportSlug}`} className="hover:text-[#B5122B] transition-colors">
            {product.sport}
          </Link>
          <span>/</span>
          <span className="text-[#171717] font-semibold truncate">{product.name}</span>
        </nav>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Sticky Ice-White 3D Studio Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 space-y-4">
            <div className="relative aspect-[4/3] bg-[#F4F6F8] border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-[0_12px_36px_rgba(23,23,23,0.06)]">
              <div
                onClick={() => setIsZoomed((z) => !z)}
                className={`w-full h-full cursor-zoom-in transition-transform duration-300 ${
                  isZoomed ? 'scale-125 cursor-zoom-out' : 'scale-100'
                }`}
              >
                <ProductImage
                  src={currentMainImage}
                  alt={product.imageAlt || product.name}
                  visualType={product.visualType}
                  primaryHex={activeColor?.hex}
                  accentHex={activeColor?.accentHex}
                  brand={product.brand}
                  sport={product.sport}
                  specLabel={Object.values(product.specs)[0] || product.sku}
                  fit="contain"
                  priority
                />
              </div>
              {currentMainImage && (
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  aria-label="Toggle image zoom"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#FFFFFF]/95 text-[#171717] border border-[#E5E5E5] hover:border-[#B5122B] hover:text-[#B5122B] rounded-lg shadow-sm transition-colors"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  {isZoomed ? 'Reset Zoom' : 'Zoom'}
                </button>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="flex flex-wrap items-center gap-3">
                {galleryImages.map((img, idx) => (
                  <button
                    key={img.label}
                    type="button"
                    onClick={() => {
                      setActiveThumbIdx(idx);
                      setIsZoomed(false);
                    }}
                    className={`w-24 aspect-[4/3] rounded-xl overflow-hidden border-2 transition-colors bg-[#F4F6F8] ${
                      activeThumbIdx === idx
                        ? 'border-[#B5122B]'
                        : 'border-[#E5E5E5] hover:border-[#171717]'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.label}
                      width={96}
                      height={72}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain p-1"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Contiguous Purchase Panel */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-4 sm:p-8 space-y-6 shadow-[0_12px_36px_rgba(23,23,23,0.06)] min-w-0">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-[#B5122B] mb-2">
                <span>
                  {product.sport} · {product.category}
                </span>
                <span className="font-mono text-[#777777]">{product.sku}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#171717] font-display uppercase leading-tight break-words">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#777777] mt-2.5">
                <span className="inline-flex items-center gap-1 font-bold text-[#171717] tabular-nums">
                  <Star className="w-4 h-4 fill-[#E5A12A] text-[#E5A12A]" />
                  {product.rating.toFixed(1)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{product.reviewCount} verified reviews</span>
                <span aria-hidden="true">·</span>
                <span className={product.inStock ? 'text-[#218653] font-bold' : 'text-[#B5122B] font-bold'}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5 pb-5 border-b border-[#E5E5E5] tabular-nums">
              <span className="text-3xl font-extrabold text-[#171717]">
                {formatINR(activePrice)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-lg text-[#777777] line-through">
                    {formatINR(product.price)}
                  </span>
                  <span className="text-xs font-bold uppercase px-2 py-0.5 rounded bg-[#FCE8EC] text-[#B5122B]">
                    Save {formatINR(product.price - activePrice)}
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-[#414141] leading-relaxed">{product.description}</p>

            {/* Colorway Selector */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#414141] mb-2">
                Colorway: <span className="text-[#171717]">{activeColor?.name}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => {
                      setSelectedColorIdx(idx);
                      setActiveThumbIdx(0);
                    }}
                    className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                      selectedColorIdx === idx
                        ? 'border-[#B5122B] bg-[#FCE8EC]/50 text-[#171717]'
                        : 'border-[#E5E5E5] text-[#414141] hover:border-[#171717]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-neutral-300"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#414141]">
                  Size / Spec: <span className="text-[#171717]">{selectedSize}</span>
                </p>
                {product.ageGroup && (
                  <span className="text-xs text-[#777777]">{product.ageGroup}</span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`min-w-[48px] px-3 py-2 text-xs font-bold rounded-lg border transition-colors ${
                      selectedSize === sz
                        ? 'bg-[#171717] text-white border-[#171717]'
                        : 'bg-[#FFFFFF] text-[#171717] border-[#E5E5E5] hover:border-[#B5122B]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3">
                <div className="inline-flex items-center border border-[#E5E5E5] rounded-lg h-11 bg-[#F4F6F8] shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-full flex items-center justify-center text-[#171717] hover:bg-[#E5E5E5] rounded-l-lg"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold tabular-nums text-[#171717]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-full flex items-center justify-center text-[#171717] hover:bg-[#E5E5E5] rounded-r-lg"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() =>
                    addToCart(product, {
                      size: selectedSize,
                      color: activeColor,
                      quantity,
                      openDrawer: true,
                    })
                  }
                  className="order-3 sm:order-2 w-full sm:w-auto sm:flex-1 h-11 inline-flex items-center justify-center gap-2 px-4 sm:px-6 text-sm font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] disabled:bg-neutral-300 shadow-[0_8px_20px_rgba(181,18,43,0.22)] transition-colors whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Bag
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Save to wishlist"
                  className={`order-2 sm:order-3 ml-auto sm:ml-0 w-11 h-11 rounded-lg border flex items-center justify-center transition-colors shrink-0 ${
                    wished
                      ? 'bg-[#FCE8EC] text-[#B5122B] border-[#B5122B]'
                      : 'bg-[#FFFFFF] text-[#171717] border-[#E5E5E5] hover:border-[#B5122B] hover:text-[#B5122B]'
                  }`}
                >
                  <Heart className="w-4 h-4" fill={wished ? 'currentColor' : 'none'} />
                </button>
              </div>

              <Link
                to={`/team-orders?product=${encodeURIComponent(product.name)}&sport=${encodeURIComponent(product.sport)}`}
                className="w-full h-10 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#171717] bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg hover:border-[#B5122B] hover:text-[#B5122B] transition-colors"
              >
                <Users className="w-4 h-4 text-[#B5122B]" />
                Request Bulk / Team Quotation for This Item
              </Link>
            </div>

            {/* Product Specifications Table */}
            <div className="pt-5 border-t border-[#E5E5E5]">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#171717] mb-3">
                Technical Specifications
              </h2>
              <dl className="divide-y divide-[#E5E5E5] text-xs">
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#777777]">Brand Line</dt>
                  <dd className="font-semibold text-[#171717]">{product.brand}</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#777777]">Target Audience</dt>
                  <dd className="font-semibold text-[#171717]">{product.audience}</dd>
                </div>
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="py-2 flex justify-between gap-4">
                    <dt className="text-[#777777] shrink-0">{key}</dt>
                    <dd className="font-semibold text-[#171717] text-right min-w-0 break-words">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#777777] pt-2">
              <CheckCircle2 className="w-4 h-4 text-[#B5122B] shrink-0" />
              <span>{BRAND_CONFIG.localStorageNotice}</span>
            </div>
          </div>
        </div>

        {/* Frequently Bought Together */}
        {bundleItems.length === 2 && (
          <section className="mt-12 bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#B5122B] mb-1">
                  Matchday Pairing
                </p>
                <h2 className="text-2xl font-bold text-[#171717] font-display uppercase mb-4">
                  Frequently Bought Together
                </h2>
                <div className="flex flex-wrap items-center gap-4">
                  {bundleItems.map((item, idx) => (
                    <React.Fragment key={item.id}>
                      <Link
                        to={`/products/${item.id}`}
                        className="flex items-center gap-3 p-3 bg-[#F4F6F8] border border-[#E5E5E5] rounded-xl hover:border-[#B5122B] transition-colors w-full sm:w-auto max-w-full min-w-0"
                      >
                        <div className="w-16 h-12 rounded-lg bg-[#FFFFFF] overflow-hidden shrink-0">
                          <ProductImage
                            src={item.image}
                            alt={item.imageAlt || item.name}
                            brand={item.brand}
                            fit="contain"
                            compact
                            className="p-1"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#171717] line-clamp-1 sm:max-w-[180px]">
                            {item.name}
                          </p>
                          <p className="text-xs font-bold text-[#B5122B] tabular-nums">
                            {formatINR(item.discountPrice ?? item.price)}
                          </p>
                        </div>
                      </Link>
                      {idx === 0 && <span className="text-xl font-bold text-[#777777]">+</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
                <div className="text-left lg:text-right">
                  <p className="text-xs text-[#777777]">Combined Bundle Price</p>
                  <p className="text-2xl font-extrabold text-[#171717] tabular-nums">
                    {formatINR(bundleTotal)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    bundleItems.forEach((b) => addToCart(b, { openDrawer: true }));
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#171717] hover:bg-[#B5122B] rounded-lg transition-colors whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add Bundle to Bag
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Related Products from Same Sport */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E5E5E5]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#171717] font-display uppercase">
                More From {product.sport}
              </h2>
              <Link
                to={`/sports/${product.sportSlug}`}
                className="text-xs font-bold uppercase tracking-wider text-[#B5122B] hover:text-[#800D22] hover:underline"
              >
                View All {product.sport}
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
