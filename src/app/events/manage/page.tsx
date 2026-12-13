
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  HeartHandshake,
  Filter,
  ArrowLeft,
} from "lucide-react";

type Event = {
  id: number;
  title: string;
  category: string;
  location: string;
  date: string;
  image: string;
  status: string;
};

const initialEvents: Event[] = [
  {
    id: 1,
    title: "Winter Clothes Distribution",
    category: "Donation",
    location: "Mirpur 10, Dhaka",
    date: "2026-12-18",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
    status: "Upcoming",
  },
  {
    id: 2,
    title: "Green Dhaka Tree Plantation",
    category: "Plantation",
    location: "Dhanmondi Lake, Dhaka",
    date: "2027-01-08",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900",
    status: "Upcoming",
  },
  {
    id: 3,
    title: "Community Food Distribution",
    category: "Donation",
    location: "Karwan Bazar, Dhaka",
    date: "2026-12-27",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=900",
    status: "Upcoming",
  },
];

export default function ManageEventsPage() {
  const [events, setEvents] = useState(initialEvents);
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

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) return;

    setEvents((previous) =>
      previous.filter((event) => event.id !== id)
    );
  };

  return (
    <main className="min-h-screen bg-[#f7faf7]">
      {/* HERO */}
      <section className="bg-[#073d2b] px-5 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-200 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to Events
          </Link>

          <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
            <HeartHandshake size={30} />
          </div>

          <p className="mt-6 text-xs font-extrabold uppercase tracking-[3px] text-emerald-300">
            Your Activities
          </p>

          <h1 className="mt-4 text-3xl font-black text-white sm:text-5xl">
            Manage Your Events
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-emerald-100/75 sm:text-base">
            Keep track of your community initiatives, update event
            information and manage your activities.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        {/* TOP BAR */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[2px] text-emerald-600">
              Event Dashboard
            </p>

            <h2 className="mt-2 text-2xl font-black text-emerald-950">
              Your Created Events
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Manage all your community events from one place.
            </p>
          </div>

          <Link
            href="/events/create"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-emerald-700"
          >
            <Plus size={19} />
            Create New Event
          </Link>
        </div>

        {/* STATS */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-emerald-100 bg-white p-6">
            <p className="text-sm font-semibold text-slate-500">
              Total Events
            </p>
            <h3 className="mt-3 text-3xl font-black text-emerald-900">
              {events.length}
            </h3>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-white p-6">
            <p className="text-sm font-semibold text-slate-500">
              Upcoming Events
            </p>
            <h3 className="mt-3 text-3xl font-black text-emerald-900">
              {events.filter((event) => event.status === "Upcoming").length}
            </h3>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-white p-6">
            <p className="text-sm font-semibold text-slate-500">
              Categories
            </p>
            <h3 className="mt-3 text-3xl font-black text-emerald-900">
              {new Set(events.map((event) => event.category)).size}
            </h3>
          </div>
        </div>

        {/* SEARCH & FILTER */}
        <div className="mb-7 flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-white p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events by title or location..."
              className="w-full rounded-xl border border-emerald-100 bg-[#fbfdfb] py-3.5 pl-12 pr-4 text-sm text-slate-800 outline-none focus:border-emerald-500"
            />
          </div>

          <div className="relative sm:w-52">
            <Filter
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-700"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full appearance-none rounded-xl border border-emerald-100 bg-[#fbfdfb] py-3.5 pl-11 pr-4 text-sm font-semibold text-emerald-900 outline-none focus:border-emerald-500"
            >
              <option value="All">All Categories</option>
              <option value="Donation">Donation</option>
              <option value="Plantation">Plantation</option>
              <option value="Education">Education</option>
              <option value="Health">Health</option>
              <option value="Cleanup">Cleanup</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* EVENT LIST */}
        <div className="space-y-5">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <div
                key={event.id}
                className="overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="h-52 w-full md:h-auto md:w-64">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-800">
                          {event.category}
                        </span>

                        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                          {event.status}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-black text-emerald-950">
                        {event.title}
                      </h3>

                      <div className="mt-4 flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:gap-6">
                        <span className="flex items-center gap-2">
                          <CalendarDays size={17} className="text-emerald-700" />
                          {new Date(event.date + "T00:00:00").toLocaleDateString(
                            "en-GB",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </span>

                        <span className="flex items-center gap-2">
                          <MapPin size={17} className="text-emerald-700" />
                          {event.location}
                        </span>
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex flex-wrap gap-3 border-t border-emerald-50 pt-5">
                      <Link
                        href={`/events/${event.id}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 px-4 py-2.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-50"
                      >
                        <Eye size={16} />
                        View
                      </Link>

                      <button
                        type="button"
                        onClick={() =>
                          alert(
                            "Edit feature will be added with backend integration."
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-lg border border-blue-200 px-4 py-2.5 text-xs font-bold text-blue-700 transition hover:bg-blue-50"
                      >
                        <Pencil size={16} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(event.id)}
                        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-emerald-200 bg-white px-5 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <CalendarDays size={30} />
              </div>

              <h3 className="mt-5 text-xl font-black text-emerald-950">
                No Events Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                No events match your search. Try another keyword or create a new event.
              </p>

              <Link
                href="/events/create"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <Plus size={18} />
                Create Event
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
