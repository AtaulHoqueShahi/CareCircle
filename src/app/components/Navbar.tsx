
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  HeartHandshake,
  ArrowUpRight,
  Menu,
  X,
  LogOut,
  UserRound,
  CalendarPlus,
  ClipboardList,
  Heart,
} from "lucide-react";

import { signOut, useSession } from "@/lib/auth-client";

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Events", href: "/events" },
  { label: "Our Impact", href: "/#impact" },
  { label: "How It Works", href: "/#how-it-works" },
];

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const router = useRouter();
  const { data: session, isPending } = useSession();

  const user = session?.user;

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await signOut();
      setMobileMenu(false);
      router.refresh();
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  const closeMobileMenu = () => {
    setMobileMenu(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="flex items-center gap-3"
        >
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

        {/* Desktop Navigation */}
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

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/events"
            className="rounded-xl px-4 py-3 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
          >
            Explore Events
          </Link>

          {/* Guest Actions */}
          {!isPending && !user && (
            <>
              <Link
                href="/login"
                className="rounded-xl border border-emerald-700 px-4 py-3 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-700"
              >
                Register
              </Link>
            </>
          )}

          {/* Logged In Actions */}
          {!isPending && user && (
            <>
              <Link
                href="/events/create"
                className="flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-700"
              >
                Start an Event
                <ArrowUpRight size={17} />
              </Link>

              {/* Profile Dropdown */}
              <div className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-xl border border-emerald-100 px-3 py-2 transition hover:bg-emerald-50"
                  aria-label="User profile menu"
                >
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 bg-cover bg-center font-bold text-emerald-800"
                    style={
                      user.image
                        ? { backgroundImage: `url(${user.image})` }
                        : undefined
                    }
                  >
                    {!user.image && user.name?.charAt(0).toUpperCase()}
                  </div>

                  <span className="max-w-24 truncate text-sm font-bold text-emerald-950">
                    {user.name}
                  </span>
                </button>

                <div className="invisible absolute right-0 top-full z-50 mt-2 w-60 rounded-xl border border-emerald-100 bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">

                  <Link
                    href="/profile"
                    className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-emerald-50"
                  >
                    <UserRound size={17} />
                    My Profile
                  </Link>

                  <div className="my-1 border-t border-slate-100" />

                  <Link
                    href="/events/create"
                    className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-emerald-50"
                  >
                    <CalendarPlus size={17} className="text-emerald-700" />
                    Create Event
                  </Link>

                  <Link
                    href="/events/manage"
                    className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-emerald-50"
                  >
                    <ClipboardList size={17} className="text-emerald-700" />
                    Manage Events
                  </Link>

                  <Link
                    href="/events/joined"
                    className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-emerald-50"
                  >
                    <Heart size={17} className="text-emerald-700" />
                    Joined Events
                  </Link>

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                  >
                    <LogOut size={17} />
                    {loggingOut ? "Logging out..." : "Logout"}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenu(!mobileMenu)}
          className="rounded-xl p-2 text-emerald-900 transition hover:bg-emerald-50 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileMenu}
        >
          {mobileMenu ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenu && (
        <nav className="space-y-2 border-t border-emerald-100 bg-white p-5 lg:hidden">

          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMobileMenu}
              className="block rounded-lg px-4 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-50"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/events"
            onClick={closeMobileMenu}
            className="block rounded-lg px-4 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-50"
          >
            Explore Events
          </Link>

          {/* Mobile Guest Actions */}
          {!isPending && !user && (
            <>
              <Link
                href="/login"
                onClick={closeMobileMenu}
                className="block rounded-lg border border-emerald-700 px-4 py-3 text-center font-bold text-emerald-800"
              >
                Login
              </Link>

              <Link
                href="/register"
                onClick={closeMobileMenu}
                className="block rounded-lg bg-emerald-800 px-4 py-3 text-center font-bold text-white"
              >
                Register
              </Link>
            </>
          )}

          {/* Mobile Logged In Actions */}
          {!isPending && user && (
            <>
              <div className="flex items-center gap-3 rounded-lg bg-emerald-50 p-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-200 bg-cover bg-center font-bold text-emerald-900"
                  style={
                    user.image
                      ? { backgroundImage: `url(${user.image})` }
                      : undefined
                  }
                >
                  {!user.image && user.name?.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <p className="truncate font-bold text-emerald-950">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {user.email}
                  </p>
                </div>
              </div>

              <Link
                href="/profile"
                onClick={closeMobileMenu}
                className="block rounded-lg px-4 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-50"
              >
                My Profile
              </Link>

              <Link
                href="/events/create"
                onClick={closeMobileMenu}
                className="flex items-center gap-2 rounded-lg px-4 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-50"
              >
                <CalendarPlus size={18} />
                Create Event
              </Link>

              <Link
                href="/events/manage"
                onClick={closeMobileMenu}
                className="flex items-center gap-2 rounded-lg px-4 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-50"
              >
                <ClipboardList size={18} />
                Manage Events
              </Link>

              <Link
                href="/events/joined"
                onClick={closeMobileMenu}
                className="flex items-center gap-2 rounded-lg px-4 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-50"
              >
                <Heart size={18} />
                Joined Events
              </Link>

              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center gap-2 rounded-lg px-4 py-3 font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
              >
                <LogOut size={17} />
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
