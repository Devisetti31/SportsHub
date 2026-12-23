import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  CreditCard,
  MapPin,
  Package,
  Printer,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { EmptyState } from '@/src/components/common/EmptyState';
import { ProductImage } from '@/src/components/common/ProductImage';
import { useStore } from '@/src/context/StoreContext';
import { OrderRecord } from '@/src/types/store';
import { formatINR } from '@/src/utils/currency';

const ORDER_STAGES: {
  key: OrderRecord['status'];
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    key: 'Order Confirmed',
    title: 'Order Confirmed',
    description: 'Your order is verified and queued for kit preparation.',
    icon: CheckCircle2,
  },
  {
    key: 'Packed',
    title: 'Packed & Quality Checked',
    description: 'Items inspected and sealed in protective sports packaging.',
    icon: Package,
  },
  {
    key: 'Shipped',
    title: 'Shipped & In Transit',
    description: 'Dispatched via priority pan-India courier network.',
    icon: Truck,
  },
  {
    key: 'Delivered',
    title: 'Delivered',
    description: 'Handed over safely at your delivery address.',
    icon: ShoppingBag,
  },
];

export const OrderStatusPage: React.FC = () => {
  const { orderId } = useParams<{ orderId?: string }>();
  const location = useLocation();
  const { getOrderById, latestOrder } = useStore();

  const stateOrder = (location.state as { order?: OrderRecord } | null)?.order;
  const order = (orderId ? getOrderById(orderId) : undefined) ?? stateOrder ?? latestOrder;

  if (!order) {
    return (
      <div className="bg-[#FAF9F7] min-h-screen py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <EmptyState
            title="No recent order found"
            description="Add products to your bag, fill in your delivery address and transaction mode, and place your order to see live order confirmation here."
            actionLabel="Browse Products"
            actionTo="/products"
          />
        </div>
      </div>
    );
  }

  const firstName = order.address.fullName.trim().split(/\s+/)[0] || 'Athlete';
  const placedDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  const activeStageIndex = Math.max(
    0,
    ORDER_STAGES.findIndex((s) => s.key === order.status)
  );
  const paymentSettlementText =
    order.transactionMode === 'Cash on Delivery' ? 'Payable on Delivery' : 'Confirmed';

  return (
    <div className="bg-[#FAF9F7] min-h-screen py-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Thanking Message Hero Card */}
        <section className="relative overflow-hidden rounded-2xl bg-[#171717] text-white p-5 sm:p-10 shadow-[0_16px_40px_rgba(23,23,23,0.16)] border border-[#292929]">
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#B5122B]/25 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] bg-[#218653]/20 border border-[#218653]/40 text-[#6EE7B7] text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                Order Placed Successfully
              </div>
              <h1 className="text-2xl sm:text-5xl font-extrabold tracking-tight font-display uppercase leading-tight">
                Thank You, {firstName}! Your Order Is Confirmed.
              </h1>
              <p className="text-sm sm:text-base text-[#E5E5E5]/85 leading-relaxed">
                Thank you for shopping with SPORTS HUB. We have received your order and queued your gear for dispatch to{' '}
                <strong className="text-white">
                  {order.address.city}, {order.address.state}
                </strong>
                . A confirmation summary has been recorded for{' '}
                <strong className="text-white">{order.address.email}</strong>.
              </p>
            </div>

            <div className="bg-[#FFFFFF]/5 border border-white/15 rounded-xl p-4 sm:p-5 w-full sm:w-auto sm:min-w-[260px] space-y-3 backdrop-blur-sm">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#E85D75] font-bold">
                  Order Number
                </p>
                <p className="text-xl sm:text-2xl font-extrabold font-display tracking-wide text-white tabular-nums break-all">
                  {order.id}
                </p>
              </div>
              <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs text-[#E5E5E5]/85">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <span>Placed On</span>
                  <span className="font-semibold text-white">{placedDate}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#E85D75]" />
                    Est. Delivery
                  </span>
                  <span className="font-bold text-[#6EE7B7]">{order.estimatedDelivery}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Order Status Tracker */}
        <section className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-6 sm:p-7 shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#E5E5E5]">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#B5122B]">
                Live Fulfillment Progress
              </p>
              <h2 className="text-2xl font-extrabold text-[#171717] font-display uppercase">
                Order Status: {order.status}
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] bg-[#218653]/10 border border-[#218653]/30 text-xs font-bold uppercase tracking-wider text-[#218653]">
              <CheckCircle2 className="w-4 h-4" />
              Expected by {order.estimatedDelivery}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ORDER_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isCompletedOrActive = idx <= activeStageIndex;
              const isCurrent = idx === activeStageIndex;
              return (
                <div
                  key={stage.key}
                  className={`p-4 rounded-xl border transition-all ${
                    isCurrent
                      ? 'border-[#B5122B] bg-[#B5122B]/[0.04]'
                      : isCompletedOrActive
                      ? 'border-[#218653]/40 bg-[#218653]/[0.04]'
                      : 'border-[#E5E5E5] bg-[#FAF9F7]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                        isCurrent
                          ? 'bg-[#B5122B] text-white'
                          : isCompletedOrActive
                          ? 'bg-[#218653] text-white'
                          : 'bg-[#FFFFFF] border border-[#E5E5E5] text-[#777777]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        isCurrent
                          ? 'text-[#B5122B]'
                          : isCompletedOrActive
                          ? 'text-[#218653]'
                          : 'text-[#777777]'
                      }`}
                    >
                      Step {idx + 1}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#171717]">{stage.title}</p>
                  <p className="text-xs text-[#777777] mt-1 leading-relaxed">{stage.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Two-Column Order Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Ordered Items */}
          <div className="lg:col-span-7 xl:col-span-8 bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-6 sm:p-7 shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-extrabold text-[#171717] font-display uppercase">
                Items in This Order ({order.items.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <span className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                INR (₹)
              </span>
            </div>

            <div className="divide-y divide-[#E5E5E5]">
              {order.items.map((item) => (
                <div key={item.cartKey} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-3 sm:gap-4 sm:items-center">
                  <Link
                    to={`/products/${item.productId}`}
                    className="w-20 h-16 rounded-xl bg-[#F4F6F8] border border-[#E5E5E5] overflow-hidden shrink-0"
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
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#B5122B]">
                      {item.sport} · {item.sku}
                    </p>
                    <Link
                      to={`/products/${item.productId}`}
                      className="text-sm sm:text-base font-bold text-[#171717] hover:text-[#B5122B] transition-colors line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#777777] mt-0.5">
                      Size: {item.size} · Color: {item.color.name} · Qty: {item.quantity} ×{' '}
                      <span className="tabular-nums">{formatINR(item.price)}</span>
                    </p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <span className="text-base font-extrabold text-[#171717] tabular-nums">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Address, Payment Mode, Totals & Actions */}
          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-6 shadow-[0_8px_24px_rgba(23,23,23,0.04)] space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#B5122B]/10 text-[#B5122B] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="text-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#777777] mb-1">
                    Delivery Address
                  </p>
                  <p className="font-bold text-[#171717]">{order.address.fullName}</p>
                  <p className="text-[#414141]">{order.address.addressLine1}</p>
                  {order.address.addressLine2 && (
                    <p className="text-[#414141]">{order.address.addressLine2}</p>
                  )}
                  <p className="text-[#414141]">
                    {order.address.city}, {order.address.state} - {order.address.pincode}
                  </p>
                  <p className="text-xs text-[#777777] mt-1">
                    Phone: {order.address.phone} · Email: {order.address.email}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E5E5] flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#B5122B]/10 text-[#B5122B] flex items-center justify-center shrink-0">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div className="text-sm flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#777777] mb-1">
                    Transaction Mode
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold text-[#171717]">{order.transactionMode}</p>
                    <span className="px-2 py-0.5 rounded-[6px] bg-[#218653]/10 text-[#218653] text-[11px] font-bold uppercase">
                      {paymentSettlementText}
                    </span>
                  </div>
                  {order.transactionDetail && (
                    <p className="text-xs text-[#777777] mt-1">{order.transactionDetail}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-6 shadow-[0_8px_24px_rgba(23,23,23,0.04)] space-y-3 text-sm">
              <h3 className="text-lg font-extrabold text-[#171717] font-display uppercase pb-2 border-b border-[#E5E5E5]">
                Payment Summary
              </h3>
              <div className="flex justify-between text-[#414141]">
                <span>Subtotal</span>
                <span className="font-bold text-[#171717] tabular-nums">
                  {formatINR(order.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#414141]">
                <span>Shipping</span>
                <span
                  className={`font-semibold tabular-nums ${
                    order.shippingFee === 0 ? 'text-[#218653]' : 'text-[#171717]'
                  }`}
                >
                  {order.shippingFee === 0 ? 'FREE' : formatINR(order.shippingFee)}
                </span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-[#218653]">
                  <span>Discount ({order.couponCode})</span>
                  <span className="font-bold tabular-nums">
                    -{formatINR(order.discountAmount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-lg font-extrabold text-[#171717] pt-3 border-t border-[#E5E5E5]">
                <span>
                  {order.transactionMode === 'Cash on Delivery' ? 'Total Payable' : 'Total Paid'}
                </span>
                <span className="tabular-nums text-[#B5122B]">{formatINR(order.total)}</span>
              </div>

              <div className="pt-3 space-y-2.5">
                <Link
                  to="/products"
                  className="w-full h-11 inline-flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] transition-colors"
                >
                  Continue Shopping
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/sports"
                    className="h-10 inline-flex items-center justify-center text-xs font-bold uppercase tracking-wider text-[#171717] bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg hover:border-[#B5122B] hover:text-[#B5122B] transition-colors"
                  >
                    Explore Sports
                  </Link>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="h-10 inline-flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#171717] bg-[#FFFFFF] border border-[#E5E5E5] rounded-lg hover:border-[#171717] transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print Receipt
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
