
import Link from "next/link";
import { HeartHandshake } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#062f22] text-emerald-100">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

       
        <div className="sm:col-span-2">
          <Link href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-white">
              <HeartHandshake size={24} />
            </div>

            <h2 className="text-2xl font-black text-white">
              Care<span className="text-emerald-400">Circle</span>
            </h2>
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-7 text-emerald-100/65">
            Bringing people together through compassion, volunteering
            and meaningful community initiatives.
          </p>
        </div>

        
        <div>
          <h3 className="font-extrabold text-white">Quick Links</h3>

          <div className="mt-5 space-y-3 text-sm text-emerald-100/70">
            <Link href="#home" className="block hover:text-white">
              Home
            </Link>
            <Link href="#events" className="block hover:text-white">
              Events
            </Link>
            <Link href="#impact" className="block hover:text-white">
              Our Impact
            </Link>
            <Link href="#how-it-works" className="block hover:text-white">
              How It Works
            </Link>
          </div>
        </div>

     
        <div>
          <h3 className="font-extrabold text-white">Our Mission</h3>

          <p className="mt-5 text-sm leading-7 text-emerald-100/70">
            A stronger community begins when people care, connect
            and take action together.
          </p>
        </div>
      </div>

     
      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-emerald-100/50">
        © 2026 CareCircle. Built with care for the community.
      </div>
    </footer>
  );
}
