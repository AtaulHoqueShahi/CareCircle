
"use client";

import Link from "next/link";
import { useState } from "react";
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
  id: number;
  title: string;
  category: string;
  location: string;
  date: string;
  image: string;
  volunteers: number;
  status: "Upcoming" | "Completed";
};

const initialEvents: JoinedEvent[] = [
  {
    id: 1,
    title: "Winter Clothes Distribution",
    category: "Donation",
    location: "Mirpur 10, Dhaka",
    date: "2026-12-18",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
    volunteers: 42,
    status: "Upcoming",
  },
  {
    id: 2,
    title: "Community Food Distribution",
    category: "Donation",
    location: "Karwan Bazar, Dhaka",
    date: "2026-12-27",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=900",
    volunteers: 45,
    status: "Upcoming",
  },
  {
    id: 3,
    title: "Green Dhaka Tree Plantation",
    category: "Plantation",
    location: "Dhanmondi Lake, Dhaka",
    date: "2027-01-08",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900",
    volunteers: 30,
    status: "Upcoming",
  },
];

const categories = ["All", "Donation", "Education", "Plantation", "Health"];

export default function JoinedEventsPage() {
  const [events] = useState<JoinedEvent[]>(initialEvents);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  const upcomingCount = events.filter(
    (event) => event.status === "Upcoming"
  ).length;

  const completedCount = events.filter(
    (event) => event.status === "Completed"
  ).length;

  return (
    <main className="min-h-screen bg-slate-50 pb-20">
      {/* Hero */}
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
              <CalendarDays className="mb-3 text-emerald-300" size={24} />
              <p className="text-3xl font-bold">{upcomingCount}</p>
              <p className="mt-1 text-sm text-emerald-100">
                Upcoming Events
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
              <CheckCircle2 className="mb-3 text-emerald-300" size={24} />
              <p className="text-3xl font-bold">{completedCount}</p>
              <p className="mt-1 text-sm text-emerald-100">
                Completed Events
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="mx-auto max-w-7xl px-5 pt-12">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
              YOUR ACTIVITIES
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Events You Are Part Of
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Manage and explore the events you have joined.
            </p>
          </div>

          <Link
            href="/events"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
          >
            Explore Events <ArrowRight size={17} />
          </Link>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row">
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
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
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
                    : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Event Cards */}
        {filteredEvents.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <article
                key={event.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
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
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                    <Clock size={14} />
                    {event.status}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-emerald-700">
                    {event.title}
                  </h3>

                  <div className="mt-4 space-y-3 text-sm text-slate-500">
                    <p className="flex items-center gap-2">
                      <MapPin size={17} className="text-emerald-600" />
                      {event.location}
                    </p>

                    <p className="flex items-center gap-2">
                      <CalendarDays
                        size={17}
                        className="text-emerald-600"
                      />
                      {new Date(
                        event.date + "T00:00:00"
                      ).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>

                    <p className="flex items-center gap-2">
                      <Users size={17} className="text-emerald-600" />
                      {event.volunteers} volunteers joined
                    </p>
                  </div>

                  <Link
                    href={`/events/${event.id}`}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-700 hover:text-white"
                  >
                    View Event <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
            <CalendarDays
              size={42}
              className="mx-auto text-slate-300"
            />
            <h3 className="mt-4 text-xl font-bold text-slate-800">
              No Events Found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or category.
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
