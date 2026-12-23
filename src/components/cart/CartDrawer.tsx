import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ProductImage } from '@/src/components/common/ProductImage';
import { BRAND_CONFIG } from '@/src/config/brand';
import { useStore } from '@/src/context/StoreContext';
import { formatINR } from '@/src/utils/currency';

export const CartDrawer: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    isCartDrawerOpen,
    closeCartDrawer,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    discountAmount,
    cartTotal,
  } = useStore();

  useEffect(() => {
    if (!isCartDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isCartDrawerOpen]);

  if (!isCartDrawerOpen) return null;

  const handleContinue = () => {
    closeCartDrawer();
    navigate('/checkout');
  };

  const remainingForFreeShipping = Math.max(0, BRAND_CONFIG.freeShippingThreshold - cartSubtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-[#171717]/60 backdrop-blur-[2px]"
        onClick={closeCartDrawer}
      />
      <div className="relative z-10 w-full max-w-md bg-[#FFFFFF] h-[100dvh] flex flex-col shadow-2xl border-l border-[#E5E5E5]">
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 bg-[#171717] text-white border-b border-[#292929]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#E85D75]" />
            <h2 className="text-xl font-bold tracking-tight font-display uppercase">
              Your Kit Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCartDrawer}
            aria-label="Close bag drawer"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#E5E5E5] hover:text-white hover:bg-[#292929] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 sm:px-6 py-2.5 bg-[#FAF9F7] border-b border-[#E5E5E5] text-xs text-[#414141]">
          {cart.length > 0 && remainingForFreeShipping > 0 ? (
            <span>
              Add <strong className="text-[#B5122B]">{formatINR(remainingForFreeShipping)}</strong> more for Free India Shipping
            </span>
          ) : cart.length > 0 ? (
            <span className="text-[#218653] font-semibold">
              Unlocked: Free Standard Shipping across India!
            </span>
          ) : (
            <span>{BRAND_CONFIG.localStorageNotice}</span>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-10 h-10 text-[#E5E5E5] mb-3" />
              <p className="text-base font-bold text-[#171717] mb-1">Your bag is empty</p>
              <p className="text-sm text-[#777777] mb-6">
                Explore apparel, footwear, and match equipment across 28 sports.
              </p>
              <Link
                to="/products"
                onClick={closeCartDrawer}
                className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] transition-colors"
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartKey}
                className="flex gap-3.5 pb-4 border-b border-[#E5E5E5] last:border-b-0"
              >
                <Link
                  to={`/products/${item.productId}`}
                  onClick={closeCartDrawer}
                  className="w-20 h-16 rounded-lg overflow-hidden bg-[#F4F6F8] border border-[#E5E5E5] shrink-0"
                >
                  <ProductImage
                    src={item.image}
                    alt={item.name}
                    visualType={item.visualType}
                    primaryHex={item.color.hex}
                    accentHex={item.color.accentHex}
                    sport={item.sport}
                    fit="contain"
                    compact
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/products/${item.productId}`}
                    onClick={closeCartDrawer}
                    className="text-sm font-bold text-[#171717] hover:text-[#B5122B] line-clamp-1"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-[#777777] mt-0.5">
                    {item.size} · {item.color.name}
                  </p>
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="inline-flex items-center border border-[#E5E5E5] rounded-lg bg-[#F4F6F8]">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.cartKey, -1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#171717] hover:bg-[#E5E5E5] rounded-l-lg"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold tabular-nums text-[#171717]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.cartKey, 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#171717] hover:bg-[#E5E5E5] rounded-r-lg"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-[#171717] tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartKey)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#777777] hover:text-[#B5122B] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4 sm:p-6 border-t border-[#E5E5E5] bg-[#FAF9F7] space-y-3">
            <div className="flex items-center justify-between text-sm text-[#414141]">
              <span>Subtotal</span>
              <span className="font-bold text-[#171717] tabular-nums">
                {formatINR(cartSubtotal)}
              </span>
            </div>
            {discountAmount > 0 && (
              <div className="flex items-center justify-between text-sm text-[#218653]">
                <span>Demo Discount</span>
                <span className="font-bold tabular-nums">
                  -{formatINR(discountAmount)}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between text-base font-extrabold text-[#171717] pt-2 border-t border-[#E5E5E5]">
              <span>Estimated Total</span>
              <span className="tabular-nums text-[#B5122B]">
                {formatINR(cartTotal)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <Link
                to="/cart"
                onClick={closeCartDrawer}
                className="px-3 sm:px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#171717] bg-[#FFFFFF] border border-[#E5E5E5] rounded-lg hover:border-[#171717] transition-colors whitespace-nowrap"
              >
                View Bag
              </Link>
              <button
                type="button"
                onClick={handleContinue}
                className="px-3 sm:px-4 py-2.5 inline-flex items-center justify-center gap-1.5 text-center text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] transition-colors whitespace-nowrap cursor-pointer"
              >
                Continue
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
