
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import {
  Search,
  MapPin,
  CalendarDays,
  ArrowRight,
  Users,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

import { getUpcomingEvents } from "@/lib/event-api";
import type { Event } from "@/lib/event-types";

const categories = [
  "All",
  "Donation",
  "Education",
  "Plantation",
  "Health",
  "Cleanup",
  "Other",
];

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchEvents() {
      try {
        setLoading(true);
        setError("");

        const data = await getUpcomingEvents();

        if (isMounted) {
          setEvents(data);
        }
      } catch (err) {
        console.error("Events Page Error:", err);

        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load events."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesCategory =
        category === "All" || event.category === category;

      const query = search.toLowerCase().trim();

      const matchesSearch =
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [events, search, category]);

  return (
    <>
      <main className="min-h-screen bg-[#f7faf7] transition-colors duration-300 dark:bg-gray-950">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#073d2b] px-5 py-20 text-center sm:py-24">
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full border border-white/10" />

          <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
              <HeartHandshake size={32} />
            </div>

            <p className="mt-6 flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-[3px] text-emerald-300">
              <Sparkles size={15} />
              Discover & Participate
            </p>

            <h1 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Upcoming Community Events
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-emerald-100/75 sm:text-base">
              Explore meaningful social activities around you.
              Join hands with your community and make a positive difference.
            </p>

            <a
              href="#all-events"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-amber-400 px-7 py-4 text-sm font-extrabold text-emerald-950 transition hover:-translate-y-1 hover:bg-amber-300"
            >
              Explore Events
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* ALL EVENTS */}
        <section
          id="all-events"
          className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20"
        >

          {/* HEADER */}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[3px] text-emerald-600 dark:text-emerald-400">
                Find Your Purpose
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-emerald-950 dark:text-white">
                Explore Events
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500 dark:text-gray-400">
                Find local community events and become part of something meaningful.
              </p>
            </div>

            {/* SEARCH */}
            <div className="relative w-full md:max-w-sm">
              <Search
                size={19}
                className="absolute left-4 top-3.5 text-slate-400"
              />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events or location..."
                className="w-full rounded-xl border border-emerald-100 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500 dark:focus:ring-emerald-900"
              />
            </div>
          </div>

          {/* CATEGORY FILTER */}
          <div className="mt-9 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${
                  category === item
                    ? "bg-emerald-800 text-white shadow-lg"
                    : "border border-emerald-100 bg-white text-slate-600 hover:border-emerald-400 hover:text-emerald-800 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* EVENTS HEADER */}
          <div className="mt-9 flex items-center justify-between border-b border-emerald-100 pb-4 dark:border-gray-800">
            <div>
              <h3 className="font-extrabold text-emerald-950 dark:text-white">
                Available Events
              </h3>

              <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
                Find opportunities to help your community.
              </p>
            </div>

            <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-extrabold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              {loading ? "Loading..." : `${filteredEvents.length} Events`}
            </span>
          </div>

          {/* LOADING */}
          {loading && (
            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-96 animate-pulse rounded-3xl bg-emerald-100/70 dark:bg-gray-800"
                />
              ))}
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="mt-10 rounded-3xl border border-red-100 bg-white px-5 py-16 text-center dark:border-red-900 dark:bg-gray-900">
              <h3 className="text-xl font-extrabold text-red-700 dark:text-red-400">
                Unable to Load Events
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
                {error}
              </p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-6 rounded-xl bg-emerald-800 px-6 py-3 text-sm font-bold text-white"
              >
                Try Again
              </button>
            </div>
          )}

          {/* EVENT CARDS */}
          {!loading && !error && (
            <>
              <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {filteredEvents.map((event) => (
                  <article
                    key={event._id}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />

                      <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 shadow">
                        {event.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-extrabold leading-snug text-emerald-950 transition group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                        {event.title}
                      </h3>

                      <p className="mt-3 line-clamp-2 text-sm leading-7 text-slate-500 dark:text-gray-400">
                        {event.description}
                      </p>

                      <div className="mt-5 space-y-3 border-b border-emerald-50 pb-5 text-xs font-medium text-slate-500 dark:border-gray-800 dark:text-gray-400">
                        <p className="flex items-center gap-2">
                          <MapPin size={16} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                          {event.location}
                        </p>

                        <p className="flex items-center gap-2">
                          <CalendarDays size={16} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                          {formatDate(event.date)}
                        </p>

                        <p className="flex items-center gap-2">
                          <Users size={16} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                          {event.joinedUsers?.length || 0} Volunteers Joined
                        </p>
                      </div>

                      <div className="mt-auto pt-6">
                        <Link
                          href={`/events/${event._id}`}
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 py-3.5 text-sm font-extrabold text-white transition hover:bg-emerald-700"
                        >
                          View Event
                          <ArrowRight size={17} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* EMPTY STATE */}
              {filteredEvents.length === 0 && (
                <div className="mt-10 rounded-3xl border border-emerald-100 bg-white px-5 py-16 text-center dark:border-gray-800 dark:bg-gray-900">
                  <Search className="mx-auto text-emerald-600 dark:text-emerald-400" size={40} />

                  <h3 className="mt-5 text-xl font-extrabold text-emerald-950 dark:text-white">
                    No Events Found
                  </h3>

                  <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
                    {events.length === 0
                      ? "There are no upcoming events available right now."
                      : "Try another search or select a different category."}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setCategory("All");
                    }}
                    className="mt-6 rounded-xl bg-emerald-800 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* CTA SECTION */}
        <section className="px-5 pb-20 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[30px] bg-emerald-900 px-7 py-14 text-center sm:px-12 sm:py-16">
            <HeartHandshake
              className="mx-auto text-amber-400"
              size={36}
            />

            <h2 className="mt-6 text-3xl font-black text-white sm:text-4xl">
              Be Part of Something Bigger
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-emerald-100/80">
              Your small contribution can create a meaningful change.
              Discover an event and start making a difference today.
            </p>

            <Link
              href="/register"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-amber-400 px-7 py-4 text-sm font-extrabold text-emerald-950 transition hover:-translate-y-1 hover:bg-amber-300"
            >
              Join Our Community
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
