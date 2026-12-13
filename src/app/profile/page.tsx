
"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import {
  UserRound,
  Mail,
  CalendarDays,
  ClipboardList,
  Heart,
  PlusCircle,
  ArrowRight,
  ShieldCheck,
  Clock,
} from "lucide-react";

export default function ProfilePage() {
  const { data: session, isPending } = useSession();

  const user = session?.user;

  if (isPending) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-700" />
          <p className="mt-4 font-semibold text-slate-600">
            Loading profile...
          </p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-5">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <UserRound className="mx-auto text-emerald-700" size={45} />
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
            Login Required
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Please log in to view your profile information.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 font-bold text-white transition hover:bg-emerald-800"
          >
            Go to Login <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  const initial = user.name?.charAt(0).toUpperCase() || "U";

  return (
    <main className="min-h-screen bg-slate-50 pb-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-green-800 px-5 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-300">
            PERSONAL DASHBOARD
          </p>

          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
            My Profile
          </h1>

          <p className="mt-3 text-sm text-emerald-100 sm:text-base">
            Your CareCircle account and volunteering activities.
          </p>
        </div>
      </section>

      <section className="mx-auto -mt-8 max-w-7xl px-5">
        <div className="grid gap-7 lg:grid-cols-3">

          {/* Profile Card */}
          <div className="h-fit overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="h-24 bg-gradient-to-r from-emerald-600 to-green-400" />

            <div className="-mt-12 px-6 pb-7">
              <div
                className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-emerald-100 bg-cover bg-center text-3xl font-black text-emerald-800 shadow-md"
                style={
                  user.image
                    ? { backgroundImage: `url(${user.image})` }
                    : undefined
                }
              >
                {!user.image && initial}
              </div>

              <h2 className="mt-4 break-words text-2xl font-extrabold text-slate-900">
                {user.name || "User"}
              </h2>

              <p className="mt-1 break-all text-sm text-slate-500">
                {user.email}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
                <ShieldCheck size={15} />
                CareCircle Member
              </div>

              <div className="my-6 border-t border-slate-100" />

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <UserRound
                    size={19}
                    className="mt-0.5 text-emerald-700"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-400">
                      Full Name
                    </p>
                    <p className="break-words text-sm font-semibold text-slate-800">
                      {user.name || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    size={19}
                    className="mt-0.5 text-emerald-700"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-400">
                      Email Address
                    </p>
                    <p className="break-all text-sm font-semibold text-slate-800">
                      {user.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays
                    size={19}
                    className="mt-0.5 text-emerald-700"
                  />
                  <div>
                    <p className="text-xs font-semibold text-slate-400">
                      Account Status
                    </p>
                    <p className="text-sm font-semibold text-slate-800">
                      Active Session
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="space-y-7 lg:col-span-2">

            {/* Welcome */}
            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Heart size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-emerald-700">
                    Welcome Back!
                  </p>
                  <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                    Hello, {user.name?.split(" ")[0] || "Volunteer"}!
                  </h2>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-500">
                Thank you for being a part of CareCircle. Your participation
                helps build a stronger and more caring community. Keep
                exploring opportunities and making a positive impact.
              </p>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="mb-4 text-xl font-extrabold text-slate-900">
                Quick Actions
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">

                <Link
                  href="/events/create"
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <PlusCircle size={24} />
                    </div>
                    <ArrowRight
                      size={20}
                      className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-700"
                    />
                  </div>

                  <h3 className="mt-5 font-bold text-slate-900">
                    Create Event
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Start a new community initiative.
                  </p>
                </Link>

                <Link
                  href="/events/manage"
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                      <ClipboardList size={24} />
                    </div>
                    <ArrowRight
                      size={20}
                      className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-700"
                    />
                  </div>

                  <h3 className="mt-5 font-bold text-slate-900">
                    Manage Events
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    View and manage your events.
                  </p>
                </Link>

                <Link
                  href="/events/joined"
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-pink-700">
                      <Heart size={24} />
                    </div>
                    <ArrowRight
                      size={20}
                      className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-700"
                    />
                  </div>

                  <h3 className="mt-5 font-bold text-slate-900">
                    Joined Events
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Explore events you have joined.
                  </p>
                </Link>

                <Link
                  href="/events"
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                      <Clock size={24} />
                    </div>
                    <ArrowRight
                      size={20}
                      className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-700"
                    />
                  </div>

                  <h3 className="mt-5 font-bold text-slate-900">
                    Explore Events
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Discover upcoming opportunities.
                  </p>
                </Link>

              </div>
            </div>

            {/* Account Notice */}
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <div className="flex gap-3">
                <ShieldCheck
                  size={22}
                  className="shrink-0 text-emerald-700"
                />
                <div>
                  <h3 className="font-bold text-emerald-950">
                    Your Account is Connected
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-emerald-800">
                    Your profile information is currently loaded from your
                    authenticated session.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
