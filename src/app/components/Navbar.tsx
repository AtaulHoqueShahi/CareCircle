
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HeartHandshake,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Events", href: "#events" },
  { label: "Our Impact", href: "#impact" },
  { label: "How It Works", href: "#how-it-works" },
];

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

      
        <Link href="#home" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-800 text-white shadow-lg">
            <HeartHandshake size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-black tracking-tight text-emerald-950">
              Care<span className="text-emerald-600">Circle</span>
            </h1>
            <p className="text-[9px] font-bold uppercase tracking-[3px] text-emerald-700">
              Together We Care
            </p>
          </div>
        </Link>


        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

       
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="#events"
            className="rounded-xl px-4 py-3 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
          >
            Explore Events
          </Link>

          <Link
            href="#events"
            className="flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-700"
          >
            Start an Event
            <ArrowUpRight size={17} />
          </Link>
        </div>

    
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="rounded-xl p-2 text-emerald-900 hover:bg-emerald-50 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileMenu}
        >
          {mobileMenu ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

    
      {mobileMenu && (
        <nav className="space-y-2 border-t border-emerald-100 bg-white p-5 lg:hidden">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenu(false)}
              className="block rounded-lg px-4 py-3 font-semibold text-emerald-900 hover:bg-emerald-50"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="#events"
            onClick={() => setMobileMenu(false)}
            className="block rounded-lg bg-emerald-800 px-4 py-3 text-center font-bold text-white"
          >
            Start an Event
          </Link>
        </nav>
      )}
    </header>
  );
}
