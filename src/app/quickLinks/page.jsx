"use client";
import { useState, useEffect } from "react";
import { ExternalLink, ArrowRight, Smartphone, Download } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faWhatsapp,
  faTelegram,
  faYoutube,
  faGoogle,
  faGoogleDrive,
} from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";

// Mock ticker data - purely decorative texture, not real market data.
// Swap for a live feed later if you want it to mean something.
const TICKER_ITEMS = [
  { symbol: "NIFTY 50", value: "24,812.35", up: true },
  { symbol: "SENSEX", value: "81,540.20", up: true },
  { symbol: "BANKNIFTY", value: "52,110.75", up: false },
  { symbol: "GOLD", value: "71,240.00", up: true },
  { symbol: "USD/INR", value: "83.42", up: false },
  { symbol: "CRUDE OIL", value: "6,812.00", up: true },
];

const LINKS = [
  {
    id: 1,
    name: "Instagram",
    description: "Daily market notes, chart breakdowns, and behind-the-scenes.",
    url: "https://www.instagram.com/globaltrading.academy?igsh=MjYydjEzbTVjZzhj",
    icon: faInstagram,
  },
  {
    id: 2,
    name: "WhatsApp Community",
    description: "Join fellow traders for live discussion and quick doubts.",
    url: "https://chat.whatsapp.com/GozKEJdz1G6CYUMvGeqJFN?mode=ems_wa_t",
    icon: faWhatsapp,
  },
  {
    id: 3,
    name: "Telegram Community",
    description: "Announcements, session reminders, and community updates.",
    url: "http://t.me/globaltrading_academy_GTA",
    icon: faTelegram,
  },
  {
    id: 4,
    name: "YouTube",
    description: "Free lessons and full session recordings, in depth.",
    url: "https://youtube.com/@globaltradingacademy-bilaspur?si=ZjzzT59_07_SYthx",
    icon: faYoutube,
  },
  {
    id: 5,
    name: "Free Trading E-book",
    description: "A beginner's starting point — request your copy.",
    url: "https://docs.google.com/forms/u/0/d/e/1FAIpQLSfd2aeL3VSoLq7dotnVRGCPQaqAEF0ilYptMSm2F7i30ijqOw/viewform?fbclid=PAVERFWANPiRFleHRuA2FlbQIxMQABp4zAIVZ2TyQ7kYAktFQdXY4pgK6wJ0KXfbDo-dJZmYEp8HcwNic5JXY2jHOn_aem_UXmgH_CeLhWr69VlRcSAiw&pli=1",
    icon: faGoogleDrive,
  },
  {
    id: 6,
    name: "Review Us on Google",
    description: "Studied with us? A quick review helps others find us.",
    url: "https://maps.app.goo.gl/kfi8h1ewqNn615VH8?g_st=com.google.maps.preview.copy",
    icon: faGoogle,
  },
];

export default function LinksShowcase() {
  const [tickerReady, setTickerReady] = useState(false);

  useEffect(() => {
    // avoids the marquee animation "jumping" before layout settles
    setTickerReady(true);
  }, []);

  const handleLinkClick = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#050608] relative overflow-hidden">
      <style>{`
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          animation: ticker-scroll 32s linear infinite;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ticker-track { animation: none; }
          .fade-up { animation: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>

      {/* Signature element: a live-market ticker strip - grounds the page
          in "trading" specifically rather than generic dark-glass SaaS */}
      <div
        aria-hidden="true"
        className="relative z-20 w-full overflow-hidden border-b border-white/10 bg-black/60 backdrop-blur-sm"
      >
        <div
          className={`flex whitespace-nowrap py-2 ${tickerReady ? "ticker-track" : ""}`}
        >
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (item, i) => (
              <span
                key={i}
                className="mx-6 inline-flex items-center gap-2 text-xs font-mono tracking-wide"
              >
                <span className="text-gray-400">{item.symbol}</span>
                <span
                  className={item.up ? "text-emerald-400" : "text-rose-400"}
                >
                  {item.up ? "▲" : "▼"} {item.value}
                </span>
              </span>
            ),
          )}
        </div>
      </div>

      {/* Single, restrained ambient glow - replaces the previous three blobs
          + 30 floating particles, which read as generic decoration rather
          than anything specific to this brand */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="relative z-10 container mx-auto max-w-4xl px-4 pb-16 pt-14">
        {/* Header */}
        <div className="mb-12 space-y-4 text-center">
          <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-cyan-300">
            GLOBAL TRADING ACADEMY
          </span>
          <h1 className="text-5xl font-bold text-white md:text-6xl">
            Everywhere We{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Trade &amp; Teach
            </span>
          </h1>
          <p className="mx-auto max-w-xl text-lg text-gray-400">
            One place for our community, courses, and resources. Pick where
            you'd like to go.
          </p>
        </div>

        {/* Mobile app CTA - now inside the same container/width as everything
            else, so it lines up instead of floating off on its own */}
        <a
          href="/app/globaltradingacademy.apk"
          className="group mb-12 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-r from-cyan-600/15 via-blue-600/10 to-cyan-600/15 p-6 backdrop-blur-xl transition-colors hover:border-cyan-400/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 sm:flex-row sm:items-center md:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/15">
              <Smartphone className="h-7 w-7 text-cyan-400" />
            </div>
            <div>
              <span className="mb-2 inline-block rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-0.5 text-[11px] font-semibold text-cyan-300">
                NEW
              </span>
              <h2 className="text-2xl font-bold text-white">
                Get the Android App
              </h2>
              <p className="mt-1 max-w-md text-sm leading-6 text-gray-400">
                Faster streaming, downloadable notes, and every course in one
                place on your phone.
              </p>
            </div>
          </div>
          <span className="flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-cyan-500/20 transition-transform group-hover:scale-105">
            <Download className="h-5 w-5" />
            Download APK
          </span>
        </a>

        {/* Links grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {LINKS.map((link, index) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.url)}
              style={{
                animation: `fadeInUp 0.5s ease-out ${index * 0.08}s both`,
              }}
              className="fade-up group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left backdrop-blur-xl transition-all duration-300 hover:border-cyan-500/30 hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 transition-colors group-hover:border-cyan-500/40">
                  <FontAwesomeIcon
                    icon={link.icon}
                    className="h-6 w-6 text-cyan-400"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <h3 className="font-semibold text-white transition-colors group-hover:text-cyan-300">
                      {link.name}
                    </h3>
                    <ArrowRight className="h-4 w-4 -translate-x-1 text-cyan-400 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                  </div>
                  <p className="mb-2 text-sm text-gray-400">
                    {link.description}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-gray-600">
                    <ExternalLink className="h-3 w-3 shrink-0" />
                    <span className="truncate">
                      {link.url.replace(/^https?:\/\//, "")}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-800/50 backdrop-blur-xl text-center">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <p className="text-gray-500 text-sm mt-6">
              © {new Date().getFullYear()} Global Trading Academy. All rights
              reserved.{" "}
              <Link
                href="/privacy-policy"
                className="text-blue-600 hover:underline"
              >
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
