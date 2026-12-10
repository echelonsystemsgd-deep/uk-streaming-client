"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  X,
  CheckCircle2,
  ShieldCheck,
  Lock,
  AlertCircle,
  Mail,
  MapPin,
  MessageSquare,
  Tv,
  Sparkles,
  RefreshCw,
  ExternalLink,
  Phone,
  User,
  ArrowRight,
} from "lucide-react";
import { PricingPlan, CATALOG_CURRENCY, HELPLINE_PHONE, WHATSAPP_PHONE } from "@/data/plans";
import { Button } from "@/components/ui/button";
import { useScrollLock } from "@/hooks/useScrollLock";

interface PayPalModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: PricingPlan | null;
}

const STREAMING_DEVICES = [
  "Amazon Fire TV Stick",
  "Samsung Smart TV (Tizen)",
  "LG Smart TV (webOS)",
  "Android TV / Google TV",
  "Apple TV 4K",
  "ChitramTV Black Edition C1 Box",
  "Windows PC / Mac",
];

export function PayPalModal({ isOpen, onClose, plan }: PayPalModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");
  const [accountIdentifier, setAccountIdentifier] = useState("");
  const [deviceType, setDeviceType] = useState(STREAMING_DEVICES[0]);
  const [submitted, setSubmitted] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useScrollLock(isOpen);

  if (!isOpen || !plan) return null;

  const currency = plan.currencySymbol || CATALOG_CURRENCY.symbol;
  const needsDeliveryAddress = plan.isBoxBundle || plan.isHardwareOnly;
  const isRenewal = Boolean(plan.isRenewal);

  const isFormValid =
    Boolean(fullName.trim()) &&
    Boolean(email && email.includes("@")) &&
    (!isRenewal || Boolean(accountIdentifier.trim())) &&
    (!needsDeliveryAddress || Boolean(address.trim()));

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError(null);
    setFullName("");
    setEmail("");
    setWhatsapp("");
    setAddress("");
    setAccountIdentifier("");
    setWhatsAppUrl("");
    onClose();
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) {
      setError("Please complete all required fields above.");
      return;
    }

    setError(null);

    // Build itemized WhatsApp message
    let message = `*New ChitramTV UK Order Enquiry*\n`;
    message += `----------------------------------------\n`;
    message += `*Package:* ${plan.name}\n`;
    message += `*Price:* ${currency}${plan.price.toFixed(2)}${plan.period ? ` (${plan.period})` : ""}\n`;
    message += `*Customer Name:* ${fullName.trim()}\n`;
    message += `*Email:* ${email.trim()}\n`;
    if (whatsapp.trim()) {
      message += `*Phone / WhatsApp:* ${whatsapp.trim()}\n`;
    }
    message += `*Streaming Device:* ${deviceType}\n`;

    if (isRenewal && accountIdentifier.trim()) {
      message += `*Existing Account / MAC:* ${accountIdentifier.trim()}\n`;
    }

    if (needsDeliveryAddress && address.trim()) {
      message += `*UK Delivery Address:* ${address.trim()}\n`;
    }

    message += `----------------------------------------\n`;
    message += `Hi ChitramTV Support, I would like to order this package. Please send me the payment details (Bank Transfer / Card) and activation instructions.`;

    const generatedUrl = `https://wa.me/447979637777?text=${encodeURIComponent(message)}`;
    setWhatsAppUrl(generatedUrl);
    setSubmitted(true);

    if (typeof window !== "undefined") {
      window.open(generatedUrl, "_blank");
    }
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 touch-none"
      style={{ overscrollBehavior: "contain" }}
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-zinc-800 bg-zinc-950 p-5 sm:p-7 text-white shadow-2xl max-h-[92vh] overflow-y-auto overscroll-contain"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute right-4 top-4 rounded-full p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Modal Header */}
            <div className="mb-4 pr-10">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-[11px] sm:text-xs font-bold text-emerald-400 mb-2">
                <MessageSquare className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>UK WhatsApp Desk • 09:00 – 18:00</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {isRenewal ? "Renew Your ChitramTV Subscription" : "Order & Payment Enquiry"}
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Fill in your details below to connect directly with our UK desk. We will confirm your device and provide instant payment details (Bank Transfer or Card).
              </p>
            </div>

            {/* Plan Preview Banner */}
            <div className="mb-4 rounded-xl border border-zinc-800 bg-zinc-900/80 p-3.5 sm:p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-bold text-sm sm:text-base text-white">{plan.name}</h4>
                    {plan.isPopular && (
                      <span className="bg-[#dd0e1c] text-white text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-400 mt-0.5">{plan.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xl sm:text-2xl font-black text-emerald-400">
                    {currency}{plan.price.toFixed(2)}
                  </div>
                  {plan.period && (
                    <div className="text-[10px] text-zinc-500 font-medium">{plan.period}</div>
                  )}
                  {plan.effectiveMonthly && plan.effectiveMonthly !== `${currency}${plan.price.toFixed(2)}` && (
                    <div className="text-[10px] text-emerald-400 font-bold mt-0.5">({plan.effectiveMonthly}/mo)</div>
                  )}
                </div>
              </div>

              {/* Inclusions Strip */}
              <div className="mt-2.5 pt-2.5 border-t border-zinc-800/80 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-300">
                <span className="flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-emerald-400" /> 500+ Live Channels
                </span>
                <span className="flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-emerald-400" /> 14-Day Cloud DVR
                </span>
                <span className="flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-emerald-400" /> UK Low-Latency CDN
                </span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleWhatsAppSubmit} className="space-y-3">
              {/* Existing Account Identifier for Renewal */}
              {isRenewal && (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4 text-emerald-400 shrink-0" />
                    <label htmlFor="modal-account-id" className="block text-xs font-bold text-white">
                      Existing Account / MAC Address <span className="text-[#dd0e1c]">*</span>
                    </label>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Enter your existing ChitramTV Account Number, Username, or Box MAC Address so we can extend your line with zero interruption.
                  </p>
                  <input
                    id="modal-account-id"
                    type="text"
                    required
                    placeholder="e.g. CTV-88492 or 00:1A:79:XX:XX:XX"
                    value={accountIdentifier}
                    onChange={(e) => setAccountIdentifier(e.target.value)}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 min-h-[48px]"
                  />
                </div>
              )}

              {/* Full Name */}
              <div>
                <label htmlFor="modal-fullname" className="block text-xs font-semibold text-zinc-300 mb-1">
                  Full Name <span className="text-[#dd0e1c]">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400 pointer-events-none" />
                  <input
                    id="modal-fullname"
                    type="text"
                    required
                    placeholder="e.g. Raj Patel"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-10 py-2.5 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 min-h-[48px]"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label htmlFor="modal-email" className="block text-xs font-semibold text-zinc-300 mb-1">
                  Email Address (for login credentials) <span className="text-[#dd0e1c]">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400 pointer-events-none" />
                  <input
                    id="modal-email"
                    type="email"
                    required
                    placeholder="your-email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-10 py-2.5 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 min-h-[48px]"
                  />
                </div>
              </div>

              {/* WhatsApp Optional Number */}
              <div>
                <label htmlFor="modal-whatsapp" className="block text-xs font-semibold text-zinc-300 mb-1">
                  Your Phone / WhatsApp Number (Optional)
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3.5 top-3.5 h-4 w-4 text-emerald-400 pointer-events-none" />
                  <input
                    id="modal-whatsapp"
                    type="tel"
                    placeholder="e.g. 07123 456789"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-10 py-2.5 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 min-h-[48px]"
                  />
                </div>
              </div>

              {/* Streaming Device Selection */}
              <div>
                <label htmlFor="modal-device" className="block text-xs font-semibold text-zinc-300 mb-1">
                  Primary Television / Device
                </label>
                <div className="relative">
                  <Tv className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400 pointer-events-none" />
                  <select
                    id="modal-device"
                    value={deviceType}
                    onChange={(e) => setDeviceType(e.target.value)}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-10 py-2.5 text-base sm:text-sm text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 min-h-[48px] appearance-none"
                  >
                    {STREAMING_DEVICES.map((d) => (
                      <option key={d} value={d} className="bg-zinc-900 text-white">
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Hardware Delivery Address if applicable */}
              {needsDeliveryAddress && (
                <div>
                  <label htmlFor="modal-address" className="block text-xs font-semibold text-zinc-300 mb-1">
                    UK Postal Delivery Address for TV Box <span className="text-[#dd0e1c]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400 pointer-events-none" />
                    <input
                      id="modal-address"
                      type="text"
                      required
                      placeholder="Street, City, Postcode, UK"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-10 py-2.5 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 min-h-[48px]"
                    />
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* WhatsApp Submit Action Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!isFormValid}
                  className="w-full min-h-[52px] px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 text-center transition-transform active:scale-[0.98] disabled:opacity-50 shadow-lg cursor-pointer select-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 focus-visible:outline-none"
                >
                  <MessageSquare className="h-5 w-5 shrink-0" />
                  <span>Continue to WhatsApp for Payment &amp; Setup</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>

              {/* Trust & Guarantee Markers */}
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 pt-2 text-[11px] text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  Direct UK Desk (07979637777)
                </span>
                <span className="flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-zinc-400" />
                  Bank Card &amp; Transfer
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-zinc-400" />
                  {needsDeliveryAddress ? "1-Year Hardware Warranty" : "7-Day Money-Back Guarantee"}
                </span>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation Screen */
          <div className="py-4 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10" />
            </div>

            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400">
              {isRenewal ? "Renewal Enquiry Formatted" : "Order Enquiry Ready on WhatsApp"}
            </span>

            <h3 className="text-xl sm:text-2xl font-black text-white">
              {isRenewal ? "Renewal Ready to Send!" : "Ready for WhatsApp Desk!"}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-sm mx-auto">
              Your details for <strong className="text-white">{fullName}</strong> ({plan.name} — {currency}{plan.price.toFixed(2)}) have been pre-filled. If WhatsApp did not open automatically, tap the button below:
            </p>

            <div className="my-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-left text-xs space-y-2">
              <div className="flex justify-between text-zinc-400">
                <span>Selected Package</span>
                <span className="text-white font-semibold">{plan.name}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Price</span>
                <span className="text-emerald-400 font-bold">{currency}{plan.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Registered Email</span>
                <span className="text-white font-mono">{email}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Primary Device</span>
                <span className="text-zinc-200">{deviceType}</span>
              </div>
              {accountIdentifier && (
                <div className="flex justify-between text-zinc-400">
                  <span>Target Account ID / MAC</span>
                  <span className="text-emerald-400 font-mono font-bold">{accountIdentifier}</span>
                </div>
              )}
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition-transform active:scale-[0.98] shadow-lg"
              >
                <MessageSquare className="h-5 w-5" />
                <span>Open WhatsApp Desk ({WHATSAPP_PHONE})</span>
                <ExternalLink className="h-4 w-4 ml-1" />
              </a>

              <a
                href={`tel:${HELPLINE_PHONE}`}
                className="w-full min-h-[46px] rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="h-4 w-4 text-[#fdc22d]" />
                <span>Call UK Phone Helpline ({HELPLINE_PHONE})</span>
              </a>

              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-zinc-400 hover:text-white"
                onClick={handleResetAndClose}
              >
                Return to Site
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return mounted ? createPortal(modalContent, document.body) : null;
}
