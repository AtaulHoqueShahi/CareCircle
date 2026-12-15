
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import ShareButton from "./ShareButton";
import { useSession } from "@/lib/auth-client";
import type { Event } from "@/lib/event-types";

import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Users,
  HeartHandshake,
  Clock,
  CheckCircle2,
  Loader2,
} from "lucide-react";

type EventResponse = {
  success: boolean;
  event?: Event;
  message?: string;
};

type ActionResponse = {
  success: boolean;
  message?: string;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

export default function EventDetailsClient({ id }: { id: string }) {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const apiUrl = process.env.NEXT_PUBLIC_AUTH_URL;

  const isJoined = Boolean(
    event &&
      session?.user?.id &&
      event.joinedUsers?.some(
        (user) => user.userId === session.user.id
      )
  );

  useEffect(() => {
    let cancelled = false;

    async function fetchEvent() {
      try {
        const baseUrl = apiUrl?.replace(/\/+$/, "");

        if (!baseUrl) {
          throw new Error("API URL is not configured.");
        }

        const response = await fetch(
          `${baseUrl}/api/events/${encodeURIComponent(id)}`,
          { cache: "no-store", credentials: "include" }
        );

        const result: EventResponse = await response.json();

        if (!response.ok || !result.success || !result.event) {
          throw new Error(result.message || "Event not found.");
        }

        if (!cancelled) {
          setEvent(result.event);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load event."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void fetchEvent();

    return () => {
      cancelled = true;
    };
  }, [apiUrl, id]);

  const refreshEvent = async () => {
    const baseUrl = apiUrl?.replace(/\/+$/, "");
    if (!baseUrl) return;

    const response = await fetch(
      `${baseUrl}/api/events/${encodeURIComponent(id)}`,
      { cache: "no-store", credentials: "include" }
    );

    const result: EventResponse = await response.json();

    if (response.ok && result.success && result.event) {
      setEvent(result.event);
    }
  };

  const handleAction = async () => {
    if (!session?.user) {
      router.push("/login");
      return;
    }

    if (!event || actionLoading) return;

    setActionLoading(true);
    setMessage("");
    setError("");

    try {
      const baseUrl = apiUrl?.replace(/\/+$/, "");
      if (!baseUrl) throw new Error("API URL is not configured.");

      const response = await fetch(
        `${baseUrl}/api/events/${encodeURIComponent(id)}/${isJoined ? "leave" : "join"}`,
        {
          method: isJoined ? "DELETE" : "POST",
          credentials: "include",
        }
      );

      const result: ActionResponse = await response.json();

      if (response.status === 401) {
        router.push("/login");
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Action failed.");
      }

      setMessage(result.message || "Success!");
      await refreshEvent();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setActionLoading(false);
    }
  };

  if (loading || isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7faf7] dark:bg-gray-950">
        <Loader2
          className="animate-spin text-emerald-700 dark:text-emerald-400"
          size={36}
        />
      </main>
    );
  }

  if (!event) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7faf7] px-5 dark:bg-gray-950">
        <div className="max-w-md rounded-3xl border border-emerald-100 bg-white p-10 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <HeartHandshake
            size={48}
            className="mx-auto text-emerald-700 dark:text-emerald-400"
          />

          <h1 className="mt-5 text-2xl font-black text-emerald-950 dark:text-white">
            Event Not Found
          </h1>

          <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-gray-400">
            {error || "This event does not exist."}
          </p>

          <Link
            href="/events"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-6 py-3 font-bold text-white transition hover:bg-emerald-700"
          >
            <ArrowLeft size={17} />
            Back to Events
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7faf7] transition-colors duration-300 dark:bg-gray-950">
      {/* HERO */}
      <section className="bg-[#073d2b] px-5 py-12 dark:bg-gray-900 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-200 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to Events
          </Link>

          <div className="mt-8 max-w-3xl">
            <span className="rounded-full bg-emerald-400/15 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              {event.category}
            </span>

            <h1 className="mt-6 text-3xl font-black leading-tight text-white sm:text-5xl">
              {event.title}
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-emerald-100/75 sm:text-base">
              {event.description}
            </p>
          </div>
        </div>
      </section>

      {/* EVENT CONTENT */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-3 lg:px-8 lg:py-16">
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <img
              src={event.image}
              alt={event.title}
              className="h-72 w-full object-cover sm:h-[420px]"
            />

            <div className="p-6 sm:p-9">
              <p className="text-xs font-extrabold uppercase tracking-[3px] text-emerald-600 dark:text-emerald-400">
                About This Event
              </p>

              <h2 className="mt-3 text-2xl font-black text-emerald-950 dark:text-white">
                Make a Difference Together
              </h2>

              <p className="mt-5 text-sm leading-8 text-slate-600 dark:text-gray-300">
                {event.description}
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-600 dark:text-gray-300">
                Join our community initiative and become part of a positive
                change. Every volunteer contribution matters. Together, we
                can build a stronger and more caring community.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 dark:bg-emerald-950/40">
                  <CheckCircle2 className="shrink-0 text-emerald-700 dark:text-emerald-400" />
                  <span className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                    Community Initiative
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 dark:bg-emerald-950/40">
                  <HeartHandshake className="shrink-0 text-emerald-700 dark:text-emerald-400" />
                  <span className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                    Volunteer Friendly
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* EVENT INFORMATION */}
        <aside className="h-fit rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-[3px] text-emerald-600 dark:text-emerald-400">
            Event Information
          </p>

          <div className="mt-7 space-y-6">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                <CalendarDays size={22} />
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400 dark:text-gray-500">
                  Event Date
                </p>
                <p className="mt-1 text-sm font-bold text-emerald-950 dark:text-white">
                  {formatDate(event.date)}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                <MapPin size={22} />
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400 dark:text-gray-500">
                  Location
                </p>
                <p className="mt-1 text-sm font-bold text-emerald-950 dark:text-white">
                  {event.location}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                <Users size={22} />
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400 dark:text-gray-500">
                  Volunteers
                </p>
                <p className="mt-1 text-sm font-bold text-emerald-950 dark:text-white">
                  {event.joinedUsers?.length || 0} People Joined
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                <Clock size={22} />
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400 dark:text-gray-500">
                  Event Type
                </p>
                <p className="mt-1 text-sm font-bold text-emerald-950 dark:text-white">
                  {event.category}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-emerald-100 pt-7 dark:border-gray-700">
            {message && (
              <p className="mb-4 rounded-xl bg-emerald-50 p-3 text-center text-sm font-semibold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                {message}
              </p>
            )}

            {error && (
              <p className="mb-4 rounded-xl bg-red-50 p-3 text-center text-sm font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-300">
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={handleAction}
              disabled={actionLoading}
              className={`flex w-full items-center justify-center gap-2 rounded-xl py-4 text-sm font-extrabold text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${
                isJoined
                  ? "bg-rose-700 hover:bg-rose-600"
                  : "bg-emerald-800 hover:bg-emerald-700"
              }`}
            >
              {actionLoading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <HeartHandshake size={18} />
              )}

              {actionLoading
                ? "Please wait..."
                : isJoined
                  ? "Leave This Event"
                  : "Join This Event"}
            </button>

            <p className="mt-4 text-center text-xs leading-6 text-slate-400 dark:text-gray-500">
              {isJoined
                ? "You have joined this community event."
                : "Sign in to join this community event."}
            </p>

            <ShareButton />
          </div>
        </aside>
      </section>
    </main>
  );
}
