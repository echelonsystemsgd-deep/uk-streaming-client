"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Lock,
  Truck,
  CheckCircle2,
  AlertCircle,
  Phone,
  MessageSquare,
  ShoppingBag,
  Tv,
  ArrowRight,
  ExternalLink,
  User,
  Mail,
  MapPin,
  RefreshCw,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { COMPANY_NAME, HELPLINE_PHONE, WHATSAPP_PHONE } from "@/data/plans";

const STREAMING_DEVICES = [
  "Amazon Fire TV Stick",
  "Samsung Smart TV (Tizen)",
  "LG Smart TV (webOS)",
  "Android TV / Google TV",
  "Apple TV 4K",
  "ChitramTV Black Edition C1 Box",
  "Windows PC / Mac",
];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [accountIdentifier, setAccountIdentifier] = useState("");
  const [deviceType, setDeviceType] = useState(STREAMING_DEVICES[0]);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<any | null>(null);
  const [whatsAppRedirectUrl, setWhatsAppRedirectUrl] = useState("");

  // Check if cart contains physical hardware
  const hasHardware = items.some(
    (item) => item.plan.isHardwareOnly || item.plan.isBoxBundle
  );
  // Check if cart contains renewal
  const hasRenewal = items.some((item) => item.plan.isRenewal);

  const validateInputs = (): boolean => {
    if (!email || !fullName) {
      setErrorMessage("Please enter your full name and email address.");
      return false;
    }
    if (!email.includes("@")) {
      setErrorMessage("Please provide a valid email address for credentials dispatch.");
      return false;
    }
    if (hasHardware && (!addressLine1 || !postalCode)) {
      setErrorMessage("Please enter your UK delivery address for courier dispatch of the TV Box.");
      return false;
    }
    if (hasRenewal && !accountIdentifier.trim()) {
      setErrorMessage("Please enter your existing Account ID or MAC Address for renewal extension.");
      return false;
    }
    return true;
  };

  /**
   * Primary Action: Format itemized WhatsApp Order & Launch Chat
   */
  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateInputs()) return;

    setErrorMessage(null);

    // Build itemized cart message
    let message = `*New ChitramTV UK Cart Order Enquiry*\n`;
    message += `----------------------------------------\n`;
    message += `*Items Ordered:*\n`;
    items.forEach((item) => {
      message += `• ${item.quantity}x ${item.plan.name} (£${(item.plan.price * item.quantity).toFixed(2)})\n`;
    });
    message += `*Total Order Value:* £${totalPrice.toFixed(2)} GBP\n`;
    message += `----------------------------------------\n`;
    message += `*Customer Details:*\n`;
    message += `*Name:* ${fullName.trim()}\n`;
    message += `*Email:* ${email.trim()}\n`;
    if (phone.trim()) {
      message += `*Phone / WhatsApp:* ${phone.trim()}\n`;
    }
    message += `*Primary Device:* ${deviceType}\n`;

    if (hasRenewal && accountIdentifier.trim()) {
      message += `*Existing Account / MAC:* ${accountIdentifier.trim()}\n`;
    }

    if (hasHardware) {
      message += `*UK Courier Address:* ${addressLine1.trim()}, ${city.trim() ? city.trim() + ", " : ""}${postalCode.trim()}\n`;
    }

    message += `----------------------------------------\n`;
    message += `Hi ChitramTV Support, I have placed an order for the items above. Please provide payment details (Bank Transfer / Card) and delivery/activation instructions.`;

    const url = `https://wa.me/447979637777?text=${encodeURIComponent(message)}`;
    setWhatsAppRedirectUrl(url);

    const savedOrder = {
      fullName,
      email,
      phone,
      total: totalPrice.toFixed(2),
      items: [...items],
      deviceType,
    };
    setSubmittedOrder(savedOrder);
    clearCart();

    if (typeof window !== "undefined") {
      window.open(url, "_blank");
    }
  };

  if (submittedOrder) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-200 shadow-lg text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded">
              Order Enquiry Pre-Filled
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2c3640]">
              Ready on WhatsApp Desk!
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
              Your order details for <strong className="text-gray-900">{submittedOrder.fullName}</strong> have been formatted. Connect directly with our UK desk to confirm payment and receive instant setup.
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-left text-xs space-y-2 max-w-md mx-auto">
            <div className="flex justify-between">
              <span className="text-gray-500">Order Total:</span>
              <span className="font-bold text-[#dd0e1c]">£{submittedOrder.total} GBP</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Registered Email:</span>
              <span className="font-semibold text-gray-900">{submittedOrder.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Selected Device:</span>
              <span className="font-semibold text-gray-900">{submittedOrder.deviceType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">UK Support Desk:</span>
              <span className="font-semibold text-emerald-700">{WHATSAPP_PHONE}</span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <a
              href={whatsAppRedirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs h-12 px-6 rounded-xl transition-colors shadow min-h-[48px] w-full"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Open WhatsApp Desk Now</span>
              <ExternalLink className="h-3.5 w-3.5 ml-1" />
            </a>

            <a
              href={`tel:${HELPLINE_PHONE}`}
              className="inline-flex items-center justify-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-semibold text-xs h-12 px-6 rounded-xl transition-colors min-h-[48px] w-full"
            >
              <Phone className="h-4 w-4 text-[#dd0e1c]" />
              <span>Call Helpline ({HELPLINE_PHONE})</span>
            </a>
          </div>

          <div className="pt-2">
            <Link
              href="/"
              className="text-xs text-gray-500 hover:text-gray-800 font-medium underline"
            >
              Return to Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto max-w-2xl px-4 py-20 text-center space-y-5">
        <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto" />
        <h1 className="text-2xl font-bold text-gray-900">Your Shopping Cart is Empty</h1>
        <p className="text-xs sm:text-sm text-gray-600">
          Please add a subscription pass, renewal, or TV Box from our catalogue to proceed with order enquiry.
        </p>
        <Link
          href="/buy-now"
          className="inline-block bg-[#dd0e1c] hover:bg-[#b00b16] text-white px-7 py-3 rounded-xl font-bold uppercase text-xs transition-colors shadow min-h-[48px]"
        >
          View Tariff Plans &amp; Hardware
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8">
      {/* Page Header */}
      <div className="border-b-2 border-[#dd0e1c] pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2">
        <div>
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
            Official UK Order Desk &bull; {COMPANY_NAME}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2c3640]">
            Order &amp; Payment Checkout
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-gray-600">
          <span className="flex items-center gap-1 text-emerald-600 font-semibold">
            <ShieldCheck className="w-4 h-4" /> 24/7 WhatsApp Support
          </span>
          <span className="hidden sm:inline">&bull;</span>
          <span className="flex items-center gap-1 text-blue-600 font-semibold">
            <Lock className="w-3.5 h-3.5" /> Bank Card &amp; Transfer Accepted
          </span>
        </div>
      </div>

      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleWhatsAppCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Customer & Delivery Details */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm space-y-6">
          {/* Step 1: Personal Details */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-gray-900 border-b pb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#2c3640] text-white flex items-center justify-center text-xs">1</span>
              <span>Customer Contact Details</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs">
              <div>
                <label className="font-bold text-gray-700 block mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Gurpreet Singh"
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-base sm:text-xs min-h-[46px] focus:outline-none focus:border-[#dd0e1c]"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. gurpreet@example.com"
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-base sm:text-xs min-h-[46px] focus:outline-none focus:border-[#dd0e1c]"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-gray-700 block mb-1">
                  Phone / WhatsApp Number (for instant activation)
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-emerald-500 pointer-events-none" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 07979637777"
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-base sm:text-xs min-h-[46px] focus:outline-none focus:border-[#dd0e1c]"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-gray-700 block mb-1">
                  Primary Television / Device
                </label>
                <div className="relative">
                  <Tv className="absolute left-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  <select
                    value={deviceType}
                    onChange={(e) => setDeviceType(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-base sm:text-xs min-h-[46px] focus:outline-none focus:border-[#dd0e1c]"
                  >
                    {STREAMING_DEVICES.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2: Renewal Verification (if cart contains renewal) */}
          {hasRenewal && (
            <div className="space-y-4 border-t pt-4">
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#dd0e1c] text-white flex items-center justify-center text-xs">2</span>
                <span>Existing Subscription Line Details</span>
              </h2>
              <div className="bg-red-50 border border-red-200 p-3.5 rounded-xl text-xs space-y-2">
                <p className="text-gray-700 font-medium">
                  Your cart includes a ChitramTV Renewal. Please provide your existing Account ID, Username, or Box MAC Address so our team extends your existing line with zero interruption.
                </p>
                <input
                  type="text"
                  required
                  value={accountIdentifier}
                  onChange={(e) => setAccountIdentifier(e.target.value)}
                  placeholder="e.g. Account Number or MAC: 00:1A:79:XX:XX:XX"
                  className="w-full px-3 py-2.5 bg-white border border-red-300 rounded-lg text-base sm:text-xs min-h-[46px] focus:outline-none focus:border-[#dd0e1c]"
                />
              </div>
            </div>
          )}

          {/* Step 3: Hardware Shipping Address (if cart contains TV Box) */}
          {hasHardware && (
            <div className="space-y-4 border-t pt-4">
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#2c3640] text-white flex items-center justify-center text-xs">
                  {hasRenewal ? "3" : "2"}
                </span>
                <span>UK Postal Delivery Address</span>
                <Truck className="w-4 h-4 text-emerald-600 ml-auto" />
              </h2>
              <p className="text-xs text-gray-500">
                Your cart includes a physical ChitramTV Black Edition C1 Box. Dispatched via Royal Mail 24/48 Tracked with a 1-year replacement warranty.
              </p>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">
                    Street Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={addressLine1}
                    onChange={(e) => setAddressLine1(e.target.value)}
                    placeholder="e.g. 15 Southall High Street"
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-base sm:text-xs min-h-[46px] focus:outline-none focus:border-[#dd0e1c]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Town / City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. London"
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-base sm:text-xs min-h-[46px] focus:outline-none focus:border-[#dd0e1c]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">
                      Postcode <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="e.g. UB1 3DB"
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-base sm:text-xs min-h-[46px] focus:outline-none focus:border-[#dd0e1c]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Order Summary & WhatsApp Action */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm space-y-5">
          <h2 className="text-base font-bold text-gray-900 border-b pb-2 flex items-center justify-between">
            <span>Order Summary</span>
            <span className="text-xs font-semibold text-gray-500">{items.length} item(s)</span>
          </h2>

          {/* Items breakdown */}
          <div className="divide-y divide-gray-100 max-h-60 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.plan.id} className="py-3 flex items-center gap-3">
                <div className="relative w-12 h-12 bg-gray-50 border rounded-lg p-1 shrink-0">
                  <Image
                    src={item.plan.image}
                    alt={item.plan.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0 text-xs">
                  <div className="font-bold text-gray-900 truncate">{item.plan.name}</div>
                  <div className="text-gray-500">Qty: {item.quantity} × £{item.plan.price.toFixed(2)}</div>
                </div>
                <div className="text-xs font-bold text-gray-900 shrink-0">
                  £{(item.plan.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Totals */}
          <div className="border-t pt-3 space-y-2 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>Sub-Total:</span>
              <span>£{totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>UK Courier / Activation:</span>
              <span className="text-emerald-600 font-bold">FREE</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-gray-900 border-t pt-2">
              <span>Total Payable:</span>
              <span className="text-[#dd0e1c]">£{totalPrice.toFixed(2)} GBP</span>
            </div>
          </div>

          {/* Primary Action Button */}
          <div className="border-t pt-4 space-y-3">
            <button
              type="submit"
              className="w-full min-h-[52px] rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer select-none"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Complete Order on WhatsApp</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <p className="text-[11px] text-gray-500 text-center leading-relaxed">
              When you click above, your order is formatted and sent directly to our 24/7 UK WhatsApp Help Desk ({WHATSAPP_PHONE}) for rapid confirmation and payment details (Bank Transfer / Card).
            </p>
          </div>

          <div className="bg-gray-50 p-3.5 rounded-xl text-[11px] text-gray-600 space-y-1.5 border border-gray-200">
            <div className="flex items-center gap-1.5 text-gray-800 font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Shiva Technology Ltd Guarantees</span>
            </div>
            <div>&bull; UK Helpline: <strong>{HELPLINE_PHONE}</strong></div>
            <div>&bull; 7-Day money-back guarantee on digital passes.</div>
            <div>&bull; 1-Year hardware warranty on set-top boxes.</div>
          </div>
        </div>
      </form>
    </div>
  );
}
