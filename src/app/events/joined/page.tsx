
"use client";

import Link from "next/link";
import {
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

import {
  CalendarDays,
  MapPin,
  Users,
  Search,
  ArrowRight,
  Heart,
  Clock,
  CheckCircle2,
} from "lucide-react";

type JoinedEvent = {
  _id: string;
  title: string;
  category: string;
  location: string;
  date: string;
  image: string;
  joinedUsers?: string[];
};

type JoinedEventsResponse = {
  success: boolean;
  count?: number;
  events?: JoinedEvent[];
  message?: string;
};

const categories = [
  "All",
  "Donation",
  "Education",
  "Plantation",
  "Health",
  "Cleanup",
  "Other",
];

function subscribeToDate(callback: () => void) {
  const interval = setInterval(callback, 60000);
  return () => clearInterval(interval);
}

function getClientToday() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

function getServerToday() {
  return 0;
}

export default function JoinedEventsPage() {
  const [events, setEvents] = useState<JoinedEvent[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const today = useSyncExternalStore(
    subscribeToDate,
    getClientToday,
    getServerToday
  );

  useEffect(() => {
    let active = true;

    const fetchJoinedEvents = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_AUTH_URL;

        if (!apiUrl) {
          throw new Error("API URL is not configured.");
        }

        const baseUrl = apiUrl.replace(/\/+$/, "");

        const response = await fetch(
          `${baseUrl}/api/events/joined/me`,
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
          }
        );

        const result: JoinedEventsResponse = await response.json();

        if (response.status === 401) {
          throw new Error(
            "Please login to see your joined events."
          );
        }

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to load joined events."
          );
        }

        if (active) {
          setEvents(
            Array.isArray(result.events) ? result.events : []
          );
        }
      } catch (err) {
        console.error("Joined Events Error:", err);

        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchJoinedEvents();

    return () => {
      active = false;
    };
  }, []);

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  const upcomingCount =
    today === 0
      ? 0
      : events.filter(
          (event) => new Date(event.date).getTime() >= today
        ).length;

  const completedCount =
    today === 0
      ? 0
      : events.filter(
          (event) => new Date(event.date).getTime() < today
        ).length;

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <main className="min-h-screen bg-slate-50 pb-20 transition-colors duration-300 dark:bg-gray-950">
      {/* HERO */}
      <section className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-green-800 px-5 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-emerald-300">
            <Heart size={17} />
            YOUR VOLUNTEERING JOURNEY
          </div>

          <h1 className="text-3xl font-extrabold sm:text-5xl">
            My Joined Events
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-emerald-100 sm:text-base">
            Every small action creates a big impact. Keep track of the
            events you have joined and continue making a difference.
          </p>

          <div className="mt-9 grid max-w-xl grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
              <CalendarDays
                className="mb-3 text-emerald-300"
                size={24}
              />
              <p className="text-3xl font-bold">
                {upcomingCount}
              </p>
              <p className="mt-1 text-sm text-emerald-100">
                Upcoming Events
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
              <CheckCircle2
                className="mb-3 text-emerald-300"
                size={24}
              />
              <p className="text-3xl font-bold">
                {completedCount}
              </p>
              <p className="mt-1 text-sm text-emerald-100">
                Completed Events
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS SECTION */}
      <section className="mx-auto max-w-7xl px-5 pt-12">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              YOUR ACTIVITIES
            </p>

            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              Events You Are Part Of
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
              Manage and explore the events you have joined.
            </p>
          </div>

          <Link
            href="/events"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
          >
            Explore Events
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors dark:border-gray-800 dark:bg-gray-900 md:flex-row">
          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={19}
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search joined events..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500 dark:focus:ring-emerald-900"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  category === item
                    ? "bg-emerald-700 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-emerald-950 dark:hover:text-emerald-400"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-20 text-center dark:border-gray-800 dark:bg-gray-900">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-700" />

            <p className="mt-4 text-sm font-semibold text-slate-500 dark:text-gray-400">
              Loading your joined events...
            </p>
          </div>
        ) : error ? (
          /* ERROR */
          <div className="rounded-2xl border border-red-200 bg-white px-5 py-16 text-center dark:border-red-900 dark:bg-gray-900">
            <h3 className="text-xl font-bold text-red-700 dark:text-red-400">
              Unable to Load Events
            </h3>

            <p className="mt-3 text-sm text-slate-500 dark:text-gray-400">
              {error}
            </p>

            <Link
              href="/login"
              className="mt-5 inline-flex rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800"
            >
              Go to Login
            </Link>
          </div>
        ) : filteredEvents.length > 0 ? (
          /* EVENT CARDS */
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => {
              const isUpcoming =
                today === 0 ||
                new Date(event.date).getTime() >= today;

              return (
                <article
                  key={event._id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow">
                      {event.category}
                    </span>

                    <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-emerald-700 shadow">
                      <CheckCircle2 size={13} />
                      Joined
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <Clock size={14} />
                      {isUpcoming ? "Upcoming" : "Completed"}
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                      {event.title}
                    </h3>

                    <div className="mt-4 space-y-3 text-sm text-slate-500 dark:text-gray-400">
                      <p className="flex items-center gap-2">
                        <MapPin
                          size={17}
                          className="shrink-0 text-emerald-600 dark:text-emerald-400"
                        />
                        {event.location}
                      </p>

                      <p className="flex items-center gap-2">
                        <CalendarDays
                          size={17}
                          className="shrink-0 text-emerald-600 dark:text-emerald-400"
                        />
                        {formatDate(event.date)}
                      </p>

                      <p className="flex items-center gap-2">
                        <Users
                          size={17}
                          className="shrink-0 text-emerald-600 dark:text-emerald-400"
                        />
                        {event.joinedUsers?.length || 0} volunteers joined
                      </p>
                    </div>

                    <Link
                      href={`/events/${event._id}`}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-700 hover:text-white dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-700 dark:hover:text-white"
                    >
                      View Event
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
            <CalendarDays
              size={42}
              className="mx-auto text-slate-300 dark:text-gray-600"
            />

            <h3 className="mt-4 text-xl font-bold text-slate-800 dark:text-white">
              No Joined Events Found
            </h3>

            <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
              {events.length === 0
                ? "You have not joined any events yet. Explore events and join one to see it here."
                : "Try another search or category."}
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="mt-5 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
