import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Banknote,
  Building2,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { EmptyState } from '@/src/components/common/EmptyState';
import { ProductImage } from '@/src/components/common/ProductImage';
import { BRAND_CONFIG } from '@/src/config/brand';
import { useStore } from '@/src/context/StoreContext';
import { ShippingAddress, TransactionMode } from '@/src/types/store';
import { formatINR } from '@/src/utils/currency';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

const NET_BANKING_BANKS = [
  'State Bank of India (SBI)',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Punjab National Bank',
];

const TRANSACTION_MODES: {
  id: TransactionMode;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'UPI',
    label: 'UPI (GPay / PhonePe / Paytm)',
    subtitle: 'Instant approval using any verified UPI ID',
    icon: Smartphone,
  },
  {
    id: 'Credit / Debit Card',
    label: 'Credit / Debit Card',
    subtitle: 'Visa, Mastercard, RuPay accepted',
    icon: CreditCard,
  },
  {
    id: 'Net Banking',
    label: 'Net Banking',
    subtitle: 'All major Indian retail & corporate banks',
    icon: Building2,
  },
  {
    id: 'Cash on Delivery',
    label: 'Cash on Delivery',
    subtitle: 'Pay via cash or UPI QR when your kit arrives',
    icon: Banknote,
  },
];

type AddressErrors = Partial<Record<keyof ShippingAddress | 'upiId' | 'cardNumber' | 'cardExpiry' | 'cardHolder', string>>;

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, cartSubtotal, discountAmount, cartTotal, appliedCouponCode, placeOrder } = useStore();

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: '',
    phone: '',
    email: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
  });

  const [transactionMode, setTransactionMode] = useState<TransactionMode>('UPI');
  const [upiId, setUpiId] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [selectedBank, setSelectedBank] = useState(NET_BANKING_BANKS[0]);
  const [errors, setErrors] = useState<AddressErrors>({});

  if (cart.length === 0) {
    return (
      <div className="bg-[#FAF9F7] min-h-screen py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <EmptyState
            title="Your shopping bag is empty"
            description="Add sportswear, footwear, or match equipment to your bag before proceeding to delivery and order placement."
            actionLabel="Browse Products"
            actionTo="/products"
          />
        </div>
      </div>
    );
  }

  const shippingFee = cartSubtotal >= BRAND_CONFIG.freeShippingThreshold ? 0 : 149;
  const grandTotal = Math.max(0, Number((cartTotal + shippingFee).toFixed(2)));

  const handleFieldChange = (field: keyof ShippingAddress, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: AddressErrors = {};

    if (!address.fullName.trim() || address.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter the recipient full name.';
    }
    const digitsPhone = address.phone.replace(/\D/g, '');
    if (digitsPhone.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email.trim())) {
      nextErrors.email = 'Enter a valid email address for order confirmation.';
    }
    if (!address.addressLine1.trim() || address.addressLine1.trim().length < 5) {
      nextErrors.addressLine1 = 'Enter your house/flat number, building, or street address.';
    }
    if (!address.city.trim()) {
      nextErrors.city = 'Enter your city or town.';
    }
    if (!address.state.trim()) {
      nextErrors.state = 'Select your state.';
    }
    if (!/^\d{6}$/.test(address.pincode.trim())) {
      nextErrors.pincode = 'Enter a valid 6-digit Indian PIN code.';
    }

    if (transactionMode === 'UPI') {
      if (!/^[\w.-]{2,}@[\w.-]{2,}$/.test(upiId.trim())) {
        nextErrors.upiId = 'Enter a valid UPI ID (example: name@okicici or 9876543210@ybl).';
      }
    } else if (transactionMode === 'Credit / Debit Card') {
      if (!cardHolder.trim()) {
        nextErrors.cardHolder = 'Enter the name printed on the card.';
      }
      const cardDigits = cardNumber.replace(/\D/g, '');
      if (cardDigits.length < 12 || cardDigits.length > 19) {
        nextErrors.cardNumber = 'Enter a valid 16-digit card number.';
      }
      if (!/^(0[1-9]|1[0-2])\/(\d{2})$/.test(cardExpiry.trim())) {
        nextErrors.cardExpiry = 'Use MM/YY format (example: 08/29).';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    let transactionDetail = '';
    if (transactionMode === 'UPI') {
      transactionDetail = `UPI ID: ${upiId.trim()}`;
    } else if (transactionMode === 'Credit / Debit Card') {
      const digits = cardNumber.replace(/\D/g, '');
      const last4 = digits.slice(-4);
      transactionDetail = `Card ending **** ${last4} (${cardHolder.trim()})`;
    } else if (transactionMode === 'Net Banking') {
      transactionDetail = selectedBank;
    } else {
      transactionDetail = 'Pay Cash / UPI QR on doorstep delivery';
    }

    const order = placeOrder({
      address: {
        ...address,
        fullName: address.fullName.trim(),
        phone: address.phone.trim(),
        email: address.email.trim(),
        addressLine1: address.addressLine1.trim(),
        addressLine2: address.addressLine2?.trim() || '',
        city: address.city.trim(),
        state: address.state.trim(),
        pincode: address.pincode.trim(),
      },
      transactionMode,
      transactionDetail,
    });

    navigate(`/order-status/${order.id}`, { state: { order } });
  };

  return (
    <div className="bg-[#FAF9F7] min-h-screen py-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5E5E5] mb-8">
          <div>
            <Link
              to="/cart"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#777777] hover:text-[#B5122B] mb-2 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Shopping Bag
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717] font-display uppercase">
              Checkout &amp; Delivery
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-[6px] bg-[#FFFFFF] border border-[#E5E5E5] text-[#777777] whitespace-nowrap">
              1. Bag
            </span>
            <span className="text-[#777777]">/</span>
            <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-[6px] bg-[#B5122B] text-white whitespace-nowrap">
              2. Address &amp; Payment
            </span>
            <span className="text-[#777777]">/</span>
            <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-[6px] bg-[#FFFFFF] border border-[#E5E5E5] text-[#777777] whitespace-nowrap">
              3. Order Status
            </span>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            {/* Step 1: Delivery Address */}
            <section className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-4 sm:p-7 shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-[#E5E5E5]">
                <div className="w-10 h-10 rounded-xl bg-[#B5122B]/10 text-[#B5122B] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#171717] font-display uppercase">
                    Delivery Address Information
                  </h2>
                  <p className="text-xs text-[#777777]">
                    Standard pan-India sports gear dispatch within 24 hours.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-1.5">
                    Full Name <span className="text-[#B5122B]">*</span>
                  </label>
                  <input
                    type="text"
                    value={address.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className={`w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border rounded-lg text-[#171717] focus:outline-none focus:bg-white ${
                      errors.fullName ? 'border-[#B5122B]' : 'border-[#E5E5E5] focus:border-[#B5122B]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-xs font-semibold text-[#B5122B] mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-1.5">
                    Mobile Number <span className="text-[#B5122B]">*</span>
                  </label>
                  <input
                    type="tel"
                    value={address.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="e.g. 9876543210"
                    className={`w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border rounded-lg text-[#171717] focus:outline-none focus:bg-white ${
                      errors.phone ? 'border-[#B5122B]' : 'border-[#E5E5E5] focus:border-[#B5122B]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs font-semibold text-[#B5122B] mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-1.5">
                    Email Address <span className="text-[#B5122B]">*</span>
                  </label>
                  <input
                    type="email"
                    value={address.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="e.g. aarav@example.com"
                    className={`w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border rounded-lg text-[#171717] focus:outline-none focus:bg-white ${
                      errors.email ? 'border-[#B5122B]' : 'border-[#E5E5E5] focus:border-[#B5122B]'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs font-semibold text-[#B5122B] mt-1">{errors.email}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-1.5">
                    House / Flat No., Building &amp; Street <span className="text-[#B5122B]">*</span>
                  </label>
                  <input
                    type="text"
                    value={address.addressLine1}
                    onChange={(e) => handleFieldChange('addressLine1', e.target.value)}
                    placeholder="Flat 402, Stadium Residency, MG Road"
                    className={`w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border rounded-lg text-[#171717] focus:outline-none focus:bg-white ${
                      errors.addressLine1 ? 'border-[#B5122B]' : 'border-[#E5E5E5] focus:border-[#B5122B]'
                    }`}
                  />
                  {errors.addressLine1 && (
                    <p className="text-xs font-semibold text-[#B5122B] mt-1">{errors.addressLine1}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-1.5">
                    Area / Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    value={address.addressLine2 || ''}
                    onChange={(e) => handleFieldChange('addressLine2', e.target.value)}
                    placeholder="Near City Sports Complex"
                    className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:bg-white focus:border-[#B5122B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-1.5">
                    City <span className="text-[#B5122B]">*</span>
                  </label>
                  <input
                    type="text"
                    value={address.city}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                    placeholder="e.g. Pune"
                    className={`w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border rounded-lg text-[#171717] focus:outline-none focus:bg-white ${
                      errors.city ? 'border-[#B5122B]' : 'border-[#E5E5E5] focus:border-[#B5122B]'
                    }`}
                  />
                  {errors.city && (
                    <p className="text-xs font-semibold text-[#B5122B] mt-1">{errors.city}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-1.5">
                      State <span className="text-[#B5122B]">*</span>
                    </label>
                    <select
                      value={address.state}
                      onChange={(e) => handleFieldChange('state', e.target.value)}
                      className="w-full h-11 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:bg-white focus:border-[#B5122B]"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-1.5">
                      PIN Code <span className="text-[#B5122B]">*</span>
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={address.pincode}
                      onChange={(e) =>
                        handleFieldChange('pincode', e.target.value.replace(/\D/g, ''))
                      }
                      placeholder="411001"
                      className={`w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border rounded-lg text-[#171717] tabular-nums focus:outline-none focus:bg-white ${
                        errors.pincode ? 'border-[#B5122B]' : 'border-[#E5E5E5] focus:border-[#B5122B]'
                      }`}
                    />
                    {errors.pincode && (
                      <p className="text-xs font-semibold text-[#B5122B] mt-1">{errors.pincode}</p>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Step 2: Transaction Mode */}
            <section className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-4 sm:p-7 shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-[#E5E5E5]">
                <div className="w-10 h-10 rounded-xl bg-[#B5122B]/10 text-[#B5122B] flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#171717] font-display uppercase">
                    Select Transaction Mode
                  </h2>
                  <p className="text-xs text-[#777777]">
                    Choose how you would like to settle this order in INR (₹).
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                {TRANSACTION_MODES.map((mode) => {
                  const Icon = mode.icon;
                  const active = transactionMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        setTransactionMode(mode.id);
                        setErrors((prev) => ({
                          ...prev,
                          upiId: undefined,
                          cardNumber: undefined,
                          cardExpiry: undefined,
                          cardHolder: undefined,
                        }));
                      }}
                      className={`text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                        active
                          ? 'border-[#B5122B] bg-[#B5122B]/[0.04] shadow-[0_6px_20px_rgba(181,18,43,0.08)]'
                          : 'border-[#E5E5E5] bg-[#FAF9F7] hover:border-[#171717]/40'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          active ? 'bg-[#B5122B] text-white' : 'bg-[#FFFFFF] text-[#414141] border border-[#E5E5E5]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#171717]">{mode.label}</span>
                          {active && <CheckCircle2 className="w-4 h-4 text-[#B5122B] shrink-0" />}
                        </div>
                        <p className="text-xs text-[#777777] mt-0.5">{mode.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Mode-specific details */}
              <div className="bg-[#FAF9F7] border border-[#E5E5E5] rounded-xl p-4 sm:p-5">
                {transactionMode === 'UPI' && (
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#414141]">
                      Enter UPI ID <span className="text-[#B5122B]">*</span>
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => {
                        setUpiId(e.target.value);
                        if (errors.upiId) setErrors((prev) => ({ ...prev, upiId: undefined }));
                      }}
                      placeholder="e.g. athlete@okicici or 9876543210@ybl"
                      className={`w-full h-11 px-3.5 text-sm bg-[#FFFFFF] border rounded-lg text-[#171717] focus:outline-none ${
                        errors.upiId ? 'border-[#B5122B]' : 'border-[#E5E5E5] focus:border-[#B5122B]'
                      }`}
                    />
                    {errors.upiId ? (
                      <p className="text-xs font-semibold text-[#B5122B]">{errors.upiId}</p>
                    ) : (
                      <p className="text-xs text-[#777777]">
                        Static storefront demo: no real bank deduction occurs.
                      </p>
                    )}
                  </div>
                )}

                {transactionMode === 'Credit / Debit Card' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-1.5">
                        Cardholder Name <span className="text-[#B5122B]">*</span>
                      </label>
                      <input
                        type="text"
                        value={cardHolder}
                        onChange={(e) => {
                          setCardHolder(e.target.value);
                          if (errors.cardHolder) setErrors((prev) => ({ ...prev, cardHolder: undefined }));
                        }}
                        placeholder="Name on card"
                        className={`w-full h-11 px-3.5 text-sm bg-[#FFFFFF] border rounded-lg text-[#171717] focus:outline-none ${
                          errors.cardHolder ? 'border-[#B5122B]' : 'border-[#E5E5E5] focus:border-[#B5122B]'
                        }`}
                      />
                      {errors.cardHolder && (
                        <p className="text-xs font-semibold text-[#B5122B] mt-1">{errors.cardHolder}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-1.5">
                        Card Number <span className="text-[#B5122B]">*</span>
                      </label>
                      <input
                        type="text"
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => {
                          const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
                          const formatted = raw.replace(/(.{4})/g, '$1 ').trim();
                          setCardNumber(formatted);
                          if (errors.cardNumber) setErrors((prev) => ({ ...prev, cardNumber: undefined }));
                        }}
                        placeholder="4532 8910 2345 6789"
                        className={`w-full h-11 px-3.5 text-sm bg-[#FFFFFF] border rounded-lg text-[#171717] tabular-nums focus:outline-none ${
                          errors.cardNumber ? 'border-[#B5122B]' : 'border-[#E5E5E5] focus:border-[#B5122B]'
                        }`}
                      />
                      {errors.cardNumber && (
                        <p className="text-xs font-semibold text-[#B5122B] mt-1">{errors.cardNumber}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#414141] mb-1.5">
                        Valid Thru (MM/YY) <span className="text-[#B5122B]">*</span>
                      </label>
                      <input
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => {
                          let val = e.target.value.replace(/[^\d]/g, '').slice(0, 4);
                          if (val.length >= 3) {
                            val = `${val.slice(0, 2)}/${val.slice(2)}`;
                          }
                          setCardExpiry(val);
                          if (errors.cardExpiry) setErrors((prev) => ({ ...prev, cardExpiry: undefined }));
                        }}
                        placeholder="08/29"
                        className={`w-full h-11 px-3.5 text-sm bg-[#FFFFFF] border rounded-lg text-[#171717] tabular-nums focus:outline-none ${
                          errors.cardExpiry ? 'border-[#B5122B]' : 'border-[#E5E5E5] focus:border-[#B5122B]'
                        }`}
                      />
                      {errors.cardExpiry && (
                        <p className="text-xs font-semibold text-[#B5122B] mt-1">{errors.cardExpiry}</p>
                      )}
                    </div>
                  </div>
                )}

                {transactionMode === 'Net Banking' && (
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#414141]">
                      Select Your Bank
                    </label>
                    <select
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#FFFFFF] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
                    >
                      {NET_BANKING_BANKS.map((bank) => (
                        <option key={bank} value={bank}>
                          {bank}
                        </option>
                      ))}
                    </select>
                    <p className="text-xs text-[#777777]">
                      Static storefront demo: your order will be confirmed immediately without external banking redirect.
                    </p>
                  </div>
                )}

                {transactionMode === 'Cash on Delivery' && (
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#218653] shrink-0 mt-0.5" />
                    <div className="text-xs text-[#414141] leading-relaxed">
                      <p className="font-bold text-[#171717] mb-0.5">
                        Pay on Delivery (Cash or UPI QR)
                      </p>
                      <p>
                        No advance payment needed. Pay <strong className="text-[#171717] tabular-nums">{formatINR(grandTotal)}</strong> to the delivery partner when inspecting your package.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-4 sm:p-6 space-y-5 shadow-[0_12px_32px_rgba(23,23,23,0.06)]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
              <h2 className="text-2xl font-extrabold text-[#171717] font-display uppercase">
                Order Summary
              </h2>
              <span className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                {cart.reduce((s, i) => s + i.quantity, 0)} Items
              </span>
            </div>

            <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
              {cart.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex items-center gap-3 pb-3 border-b border-[#E5E5E5] last:border-b-0 last:pb-0"
                >
                  <div className="w-16 h-14 rounded-lg bg-[#F4F6F8] border border-[#E5E5E5] overflow-hidden shrink-0">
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
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-[#171717] line-clamp-1">{item.name}</p>
                    <p className="text-xs text-[#777777]">
                      {item.size} · {item.color.name} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-[#171717] tabular-nums shrink-0">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 pt-3 border-t border-[#E5E5E5] text-sm">
              <div className="flex justify-between text-[#414141]">
                <span>Bag Subtotal</span>
                <span className="font-bold text-[#171717] tabular-nums">
                  {formatINR(cartSubtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#414141]">
                <span>Standard Delivery</span>
                <span
                  className={`font-semibold tabular-nums ${
                    shippingFee === 0 ? 'text-[#218653]' : 'text-[#171717]'
                  }`}
                >
                  {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#218653]">
                  <span>Discount ({appliedCouponCode})</span>
                  <span className="font-bold tabular-nums">-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-xl font-extrabold text-[#171717] pt-3 border-t border-[#E5E5E5]">
                <span>Total Payable</span>
                <span className="tabular-nums text-[#B5122B]">{formatINR(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-12 inline-flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] shadow-[0_8px_20px_rgba(181,18,43,0.28)] transition-all cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              Place the Order · {formatINR(grandTotal)}
            </button>

            <p className="text-[11px] text-[#777777] text-center leading-normal">
              Static storefront preview: clicking &ldquo;Place the Order&rdquo; records your order locally and takes you to your live confirmation &amp; order status page.
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
};
