"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Eye,
  Check,
  Star,
  X,
  ArrowRight,
  MessageSquare,
} from "lucide-react";
import { PRICING_PLANS, PricingPlan } from "@/data/plans";
import { useScrollLock } from "@/hooks/useScrollLock";

interface PricingSectionProps {
  onSelectPlan: (plan: PricingPlan) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [quickviewPlan, setQuickviewPlan] = useState<PricingPlan | null>(null);

  // Lock background scrolling when Quickview modal is open
  useScrollLock(Boolean(quickviewPlan));

  return (
    <section id="plans" className="py-8 sm:py-16 bg-[#f4f6f8] border-b border-gray-200">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Title Bar in Journal 3 Style */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-b-2 border-[#dd0e1c] pb-3 mb-6 sm:mb-8 gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2c3640] tracking-tight">
              Official UK Tariff Plans &amp; Hardware
            </h2>
          </div>
          <p className="text-xs text-gray-600 sm:text-right max-w-md">
            All prices in British Pounds (£ GBP). 14 Days Catch-Up TV included. Instant WhatsApp activation (All Days 09:00 – 18:00) &amp; UK courier dispatch.
          </p>
        </div>

        {/* 6-Product Grid (Clean Single-CTA Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className="bg-white rounded-xl border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden group"
            >
              {/* Product Card Top: Badges & Image */}
              <div className="relative h-52 sm:h-auto sm:aspect-square w-full bg-gray-50 p-4 sm:p-6 flex items-center justify-center border-b border-gray-100">
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute top-3 left-3 z-10 bg-[#dd0e1c] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">
                    {plan.badge}
                  </div>
                )}
                {plan.originalPrice && (
                  <div className="absolute top-3 right-3 z-10 bg-[#fdc22d] text-gray-900 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded shadow-sm">
                    Sale
                  </div>
                )}

                <div className="relative w-40 h-40 sm:w-48 sm:h-48 transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={plan.image}
                    alt={plan.name}
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Quickview Floating Button (always accessible on touch, hover-reveal on desktop) */}
                <button
                  onClick={() => setQuickviewPlan(plan)}
                  className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 bg-[#2c3640]/90 hover:bg-[#2c3640] text-white text-[11px] sm:text-xs font-semibold px-3 sm:px-4 py-1.5 rounded-full opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow flex items-center gap-1.5 backdrop-blur-sm cursor-pointer"
                  title="Preview details"
                >
                  <Eye className="w-3.5 h-3.5 text-[#fdc22d]" />
                  <span>Quickview</span>
                </button>
              </div>

              {/* Product Card Body: Info & Price */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 mb-2 text-[#fdc22d]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                    <span className="text-[11px] text-gray-400 font-semibold ml-1">
                      5.0 (UK Verified)
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-gray-900 leading-snug line-clamp-2 min-h-[40px]">
                    {plan.name}
                  </h3>

                  {/* Pricing row */}
                  <div className="mt-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-[#dd0e1c]">
                        £{plan.price.toFixed(2)}
                      </span>
                      {plan.originalPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          £{plan.originalPrice.toFixed(2)}
                        </span>
                      )}
                      <span className="text-xs font-bold text-gray-600">
                        ({plan.period})
                      </span>
                    </div>

                    {/* Effective Monthly Breakdown Pill */}
                    {plan.effectiveMonthly && (
                      <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                        <span className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-extrabold px-2 py-0.5 rounded-md">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Rate: {plan.effectiveMonthly}/month
                        </span>
                        {plan.savings && (
                          <span className="text-[10px] font-bold text-[#dd0e1c] bg-red-50 border border-red-200 px-1.5 py-0.5 rounded">
                            {plan.savings}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Highlights list */}
                  <div className="mt-4 space-y-1.5 text-xs text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#50ad55] shrink-0" />
                      <span>500+ Indian Live TV Channels</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#50ad55] shrink-0" />
                      <span>14 Days Catch-Up TV DVR</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#50ad55] shrink-0" />
                      <span>Up to {plan.devices} simultaneous devices</span>
                    </div>
                  </div>
                </div>

                {/* Single Primary Action: Order via WhatsApp */}
                <div className="mt-5 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => onSelectPlan(plan)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs sm:text-sm font-bold uppercase py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer select-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    <MessageSquare className="w-4 h-4 text-white" />
                    <span>Order on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quickview Modal */}
      {quickviewPlan && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 touch-none"
          style={{ overscrollBehavior: "contain" }}
          onClick={() => setQuickviewPlan(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90dvh] flex flex-col overflow-hidden border border-gray-300 animate-in fade-in zoom-in-95 pointer-events-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#2c3640] text-white p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-xs bg-[#dd0e1c] px-2.5 py-0.5 rounded font-bold uppercase">
                  Product Details
                </span>
                <span className="text-xs text-gray-300">ChitramTV UK Official</span>
              </div>
              <button
                onClick={() => setQuickviewPlan(null)}
                className="text-gray-300 hover:text-white p-1 rounded-full hover:bg-gray-700/50 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 items-center">
              <div className="relative h-44 sm:h-auto sm:aspect-square w-full bg-gray-50 border rounded-xl p-4 flex items-center justify-center">
                <Image
                  src={quickviewPlan.image}
                  alt={quickviewPlan.name}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900 leading-snug">
                  {quickviewPlan.name}
                </h3>

                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#dd0e1c]">
                    £{quickviewPlan.price.toFixed(2)}
                  </span>
                  {quickviewPlan.originalPrice && (
                    <span className="text-sm font-medium text-gray-400 line-through">
                      £{quickviewPlan.originalPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="text-xs text-gray-500 font-semibold">
                    ({quickviewPlan.period})
                  </span>
                </div>

                {quickviewPlan.effectiveMonthly && (
                  <div className="mt-1 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded">
                      Rate: {quickviewPlan.effectiveMonthly}/month
                    </span>
                    {quickviewPlan.savings && (
                      <span className="text-xs font-bold text-[#dd0e1c]">
                        ({quickviewPlan.savings})
                      </span>
                    )}
                  </div>
                )}

                <p className="text-xs text-gray-600 leading-relaxed">
                  {quickviewPlan.description}
                </p>

                {/* Feature Bullet Points */}
                <div className="space-y-1.5 text-xs text-gray-700 max-h-40 overflow-y-auto pr-1">
                  {quickviewPlan.features.slice(0, 5).map((f, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#50ad55] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                {/* Single Primary Action inside Quickview */}
                <div className="pt-3 border-t border-gray-100">
                  <button
                    onClick={() => {
                      const p = quickviewPlan;
                      setQuickviewPlan(null);
                      onSelectPlan(p);
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs sm:text-sm font-bold uppercase py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow cursor-pointer select-none"
                  >
                    <MessageSquare className="w-4 h-4 text-white" />
                    <span>Order on WhatsApp — £{quickviewPlan.price.toFixed(2)}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
