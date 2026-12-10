import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, Clock, Heart, User, CheckCircle } from "lucide-react";

export function TopBanner() {
  return (
    <div
      style={{ paddingTop: "max(6px, env(safe-area-inset-top))" }}
      className="bg-[#2c3640] text-gray-300 text-[11px] sm:text-xs pb-1.5 px-3 sm:px-4 border-b border-gray-700/60 select-none"
    >
      <div className="container mx-auto max-w-7xl flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Call Now Helpline & Catch-up note */}
        <div className="flex items-center gap-3 sm:gap-4 font-medium min-w-0">
          <a
            href="tel:07979637777"
            className="flex items-center gap-1.5 text-white hover:text-[#fdc22d] transition-colors whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-[#fdc22d] shrink-0" />
            <span>
              <span className="hidden sm:inline">Call now: </span>
              <span className="sm:hidden">Call: </span>
              <strong className="text-white tabular-nums">07979637777</strong>
            </span>
          </a>
          <span className="text-gray-500 hidden md:inline">|</span>
          <span className="hidden md:flex items-center gap-1.5 text-gray-300 whitespace-nowrap">
            <Clock className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            <span>14 Days Catch-Up TV Included</span>
          </span>
          <span className="text-gray-500 hidden lg:inline">|</span>
          <span className="hidden lg:flex items-center gap-1.5 text-gray-300 whitespace-nowrap">
            <CheckCircle className="h-3.5 w-3.5 text-blue-400 shrink-0" />
            <span>Part of Shiva Technology Ltd</span>
          </span>
        </div>

        {/* Right: Mobile compact hours & currency / Desktop full WhatsApp + Support */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          <div className="flex sm:hidden items-center gap-1.5 text-gray-300 font-medium whitespace-nowrap">
            <Clock className="h-3 w-3 text-emerald-400 shrink-0" />
            <span>09:00–18:00</span>
            <span className="text-gray-600">•</span>
            <span className="text-[#fdc22d] font-bold">£ GBP</span>
          </div>

          <div className="hidden sm:flex items-center gap-1 text-gray-300 font-semibold whitespace-nowrap">
            <span>Currency:</span>
            <span className="text-[#fdc22d] font-bold">£ GBP</span>
          </div>

          <span className="text-gray-600 hidden sm:inline">|</span>

          <a
            href="https://wa.me/447979637777"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-medium whitespace-nowrap"
          >
            <MessageSquare className="h-3 w-3 shrink-0" />
            <span>WhatsApp: +44 7979637777 (09:00 - 18:00)</span>
          </a>

          <span className="text-gray-600 hidden md:inline">|</span>

          <Link
            href="/contact"
            className="hidden md:flex items-center gap-1 text-gray-300 hover:text-white transition-colors whitespace-nowrap"
          >
            <User className="h-3 w-3 shrink-0" />
            <span>Support Desk</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
