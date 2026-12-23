import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare, Minus, Plus, Trash2 } from 'lucide-react';
import { EmptyState } from '@/src/components/common/EmptyState';
import { ProductImage } from '@/src/components/common/ProductImage';
import { BRAND_CONFIG, buildMailtoUrl, buildWhatsAppUrl } from '@/src/config/brand';
import { useStore } from '@/src/context/StoreContext';
import { formatINR } from '@/src/utils/currency';

export const CartPage: React.FC = () => {
  const {
    cart,
    products,
    appliedCouponCode,
    cartSubtotal,
    discountAmount,
    cartTotal,
    updateCartQuantity,
    updateCartItemVariant,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput('');
  };

  const bagSummaryMessage = [
    `SPORTS HUB - Kit Bag Order Enquiry`,
    `(Local frontend bag summary — not a confirmed payment)`,
    `--------------------------------`,
    ...cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} [${item.sku}] | Size: ${item.size} | Color: ${item.color.name} | Qty: ${item.quantity} | ${formatINR(item.price * item.quantity)}`
    ),
    `--------------------------------`,
    `Subtotal: ${formatINR(cartSubtotal)}`,
    discountAmount > 0
      ? `Demo Coupon (${appliedCouponCode}): -${formatINR(discountAmount)}`
      : '',
    `Estimated Total: ${formatINR(cartTotal)}`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="bg-[#FAF9F7] min-h-screen py-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5E5E5] mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#B5122B] mb-1">
              Kit Summary · INR (₹)
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717] font-display uppercase">
              Shopping Bag
            </h1>
            <p className="text-xs text-[#777777] mt-1">{BRAND_CONFIG.localStorageNotice}</p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/products"
              className="text-xs font-bold uppercase tracking-wider text-[#B5122B] hover:text-[#800D22] hover:underline whitespace-nowrap"
            >
              Continue Shopping
            </Link>
            {cart.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-bold uppercase tracking-wider text-[#777777] hover:text-[#B5122B] whitespace-nowrap"
              >
                Clear Bag
              </button>
            )}
          </div>
        </div>

        {cart.length === 0 ? (
          <EmptyState
            title="Your shopping bag is currently empty"
            description="Browse sportswear, footwear, and athletic equipment across 28 sports."
            actionLabel="Explore Products"
            actionTo="/products"
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => {
                const sourceProduct = products.find((p) => p.id === item.productId);
                const sizeOptions = sourceProduct?.sizes || [item.size];
                const colorOptions = sourceProduct?.colors || [item.color];

                return (
                  <div
                    key={item.cartKey}
                    className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5 shadow-[0_8px_24px_rgba(23,23,23,0.04)]"
                  >
                    <Link
                      to={`/products/${item.productId}`}
                      className="w-full sm:w-32 aspect-[4/3] bg-[#F4F6F8] border border-[#E5E5E5] rounded-xl overflow-hidden shrink-0"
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

                    <div className="flex-1 min-w-0 space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-4">
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] uppercase font-bold tracking-wider text-[#B5122B]">
                            {item.sport} · {item.sku}
                          </p>
                          <Link
                            to={`/products/${item.productId}`}
                            className="text-base font-bold text-[#171717] hover:text-[#B5122B] transition-colors"
                          >
                            {item.name}
                          </Link>
                        </div>
                        <span className="text-base font-extrabold text-[#171717] tabular-nums shrink-0">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <select
                          value={item.size}
                          aria-label="Change size"
                          onChange={(e) =>
                            updateCartItemVariant(item.cartKey, { size: e.target.value })
                          }
                          className="h-9 px-2.5 text-xs bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
                        >
                          {sizeOptions.map((sz) => (
                            <option key={sz} value={sz}>
                              Size: {sz}
                            </option>
                          ))}
                        </select>

                        <select
                          value={item.color.name}
                          aria-label="Change colorway"
                          onChange={(e) => {
                            const found = colorOptions.find((c) => c.name === e.target.value);
                            if (found) updateCartItemVariant(item.cartKey, { color: found });
                          }}
                          className="h-9 px-2.5 text-xs bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
                        >
                          {colorOptions.map((c) => (
                            <option key={c.name} value={c.name}>
                              Color: {c.name}
                            </option>
                          ))}
                        </select>

                        <div className="inline-flex items-center border border-[#E5E5E5] rounded-lg h-9 bg-[#F4F6F8]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.cartKey, -1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-full flex items-center justify-center text-[#171717] hover:bg-[#E5E5E5] rounded-l-lg"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-bold tabular-nums text-[#171717]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.cartKey, 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-full flex items-center justify-center text-[#171717] hover:bg-[#E5E5E5] rounded-r-lg"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartKey)}
                          className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#777777] hover:text-[#B5122B] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-4 sm:p-6 space-y-5 shadow-[0_12px_32px_rgba(23,23,23,0.06)]">
              <h2 className="text-2xl font-bold text-[#171717] font-display uppercase">
                Order Summary
              </h2>

              <form onSubmit={handleCouponSubmit} className="space-y-2">
                <label className="block text-xs font-bold uppercase text-[#414141]">
                  Promo Code (Try TEAM15 or PLAY10)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="TEAM15"
                    className="flex-1 h-9 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg uppercase focus:outline-none focus:border-[#B5122B]"
                  />
                  <button
                    type="submit"
                    className="px-4 h-9 text-xs font-bold uppercase text-white bg-[#171717] rounded-lg hover:bg-[#B5122B] transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponFeedback && (
                  <p
                    className={`text-xs font-semibold ${
                      couponFeedback.ok ? 'text-[#218653]' : 'text-[#B5122B]'
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}
                {appliedCouponCode && (
                  <div className="flex items-center justify-between text-xs text-[#218653] bg-[#218653]/10 border border-[#218653]/30 rounded-lg px-2.5 py-1.5">
                    <span>Active Coupon: {appliedCouponCode}</span>
                    <button type="button" onClick={removeCoupon} className="underline font-semibold">
                      Remove
                    </button>
                  </div>
                )}
              </form>

              <div className="space-y-2.5 pt-3 border-t border-[#E5E5E5] text-sm">
                <div className="flex justify-between text-[#414141]">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#171717] tabular-nums">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#414141]">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-[#218653] tabular-nums">
                    {cartSubtotal >= BRAND_CONFIG.freeShippingThreshold ? 'FREE' : formatINR(149)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#218653]">
                    <span>Discount ({appliedCouponCode})</span>
                    <span className="font-bold tabular-nums">
                      -{formatINR(discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-extrabold text-[#171717] pt-2.5 border-t border-[#E5E5E5]">
                  <span>Estimated Total</span>
                  <span className="tabular-nums text-[#B5122B]">
                    {formatINR(
                      Math.max(
                        0,
                        cartTotal + (cartSubtotal >= BRAND_CONFIG.freeShippingThreshold ? 0 : 149)
                      )
                    )}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <Link
                  to="/checkout"
                  className="w-full h-12 inline-flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] shadow-[0_8px_20px_rgba(181,18,43,0.24)] transition-colors"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(bagSummaryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-white bg-[#218653] rounded-lg hover:opacity-90 transition-opacity"
                >
                  <MessageSquare className="w-4 h-4" />
                  Enquire Bag via WhatsApp
                </a>
                <a
                  href={buildMailtoUrl('SPORTS HUB Kit Bag Enquiry', bagSummaryMessage)}
                  className="w-full h-10 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#171717] bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg hover:border-[#B5122B] hover:text-[#B5122B] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Send Bag Summary by Email
                </a>
              </div>
              <p className="text-[11px] text-[#777777] leading-normal">
                Click Continue to enter your delivery address and select a transaction mode, or send a WhatsApp/Email enquiry directly.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
