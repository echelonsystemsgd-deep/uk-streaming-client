"use client";

import React, { createContext, useContext, useState } from "react";
import { Phone, Clock } from "lucide-react";
import { CartProvider } from "@/context/CartContext";
import { TopBanner } from "@/components/layout/TopBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyFooterBar } from "@/components/layout/StickyFooterBar";
import { PayPalModal } from "@/components/checkout/PayPalModal";
import { PRICING_PLANS, PricingPlan } from "@/data/plans";

interface SiteShellContextType {
  openPlan: (plan: PricingPlan) => void;
  quickSubscribe: () => void;
}

const SiteShellContext = createContext<SiteShellContextType>({
  openPlan: () => {},
  quickSubscribe: () => {},
});

export const useSiteShell = () => useContext(SiteShellContext);

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const quickSubscribe = () => {
    const popularPlan = PRICING_PLANS.find((p) => p.isPopular) || PRICING_PLANS[0];
    setSelectedPlan(popularPlan);
    setIsModalOpen(true);
  };

  const openPlan = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  return (
    <CartProvider>
      <SiteShellContext.Provider value={{ openPlan, quickSubscribe }}>
        <div className="min-h-screen flex flex-col bg-[#f4f6f8] text-gray-900">
          {/* Header */}
          <TopBanner />
          <Navbar onSubscribeClick={quickSubscribe} />

          {/* Mobile-only crisp sub-header utility bar (placed below white Navbar to stay clear of iOS Safari top blur) */}
          <div className="sm:hidden bg-[#2c3640] text-gray-300 text-[11px] py-1.5 px-3 border-b border-gray-700/60 select-none">
            <div className="flex items-center justify-between gap-2">
              <a
                href="tel:07979637777"
                className="flex items-center gap-1.5 text-white hover:text-[#fdc22d] transition-colors whitespace-nowrap font-medium"
              >
                <Phone className="h-3.5 w-3.5 text-[#fdc22d] shrink-0" />
                <span>
                  Call: <strong className="text-white tabular-nums">07979637777</strong>
                </span>
              </a>
              <div className="flex items-center gap-1.5 text-gray-300 font-medium whitespace-nowrap">
                <Clock className="h-3 w-3 text-emerald-400 shrink-0" />
                <span>09:00–18:00</span>
                <span className="text-gray-600">•</span>
                <span className="text-[#fdc22d] font-bold">£ GBP</span>
              </div>
            </div>
          </div>

          {/* Page Content */}
          <main className="flex-1 pb-16">{children}</main>

          <Footer />

          <StickyFooterBar onSubscribeClick={quickSubscribe} />

          <PayPalModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            plan={selectedPlan}
          />
        </div>
      </SiteShellContext.Provider>
    </CartProvider>
  );
}
