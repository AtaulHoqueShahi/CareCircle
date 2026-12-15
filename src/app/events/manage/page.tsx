
"use client";

import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";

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
  Users,
  X,
  Save,
  Loader2,
} from "lucide-react";

type Event = {
  _id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  date: string;
  image: string;
  joinedUsers?: unknown[];
};

type EventsResponse = {
  success: boolean;
  events?: Event[];
  message?: string;
};

const categories = [
  "Donation",
  "Education",
  "Plantation",
  "Health",
  "Cleanup",
  "Other",
];

function subscribeToClock(callback: () => void) {
  const interval = setInterval(callback, 60000);
  return () => clearInterval(interval);
}

function getClientNow() {
  return Math.floor(Date.now() / 60000) * 60000;
}

function getServerNow() {
  return 0;
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getDateInputValue = (date: string) => {
  const parsedDate = new Date(date);

  const year = parsedDate.getFullYear();
  const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
  const day = String(parsedDate.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getTodayDate = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const inputClass =
  "w-full rounded-xl border border-emerald-100 bg-[#fbfdfb] px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500";

const labelClass =
  "mb-2 block text-sm font-bold text-slate-700 dark:text-gray-200";

export default function ManageEventsPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const now = useSyncExternalStore(
    subscribeToClock,
    getClientNow,
    getServerNow
  );

  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [success, setSuccess] = useState("");

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Donation",
    image: "",
    location: "",
    date: "",
  });

  const apiUrl = process.env.NEXT_PUBLIC_AUTH_URL?.replace(/\/+$/, "");

  const fetchMyEvents = async () => {
    try {
      if (!apiUrl) {
        throw new Error("API URL is not configured.");
      }

      const response = await fetch(`${apiUrl}/api/events/mine`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const result: EventsResponse = await response.json();

      if (response.status === 401) {
        router.replace("/login");
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load your events."
        );
      }

      setEvents(Array.isArray(result.events) ? result.events : []);
      setError("");
    } catch (err) {
      console.error("Manage Events Error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      router.replace("/login");
      return;
    }

    const timer = setTimeout(() => {
      void fetchMyEvents();
    }, 0);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPending, session, router]);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query);

      const matchesCategory =
        category === "All" || event.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [events, search, category]);

  const upcomingCount = events.filter(
    (event) => new Date(event.date).getTime() >= now
  ).length;

  const completedCount = events.length - upcomingCount;

  const openEditModal = (event: Event) => {
    setActionError("");
    setSuccess("");

    setEditingEvent(event);

    setFormData({
      title: event.title,
      description: event.description,
      category: event.category,
      image: event.image,
      location: event.location,
      date: getDateInputValue(event.date),
    });
  };

  const closeEditModal = () => {
    if (saving) return;

    setEditingEvent(null);
    setActionError("");
  };

  const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editingEvent || !apiUrl) return;

    const title = formData.title.trim();
    const description = formData.description.trim();
    const location = formData.location.trim();
    const image = formData.image.trim();
    const date = formData.date;

    if (!title) {
      setActionError("Please enter an event title.");
      return;
    }

    if (title.length < 3) {
      setActionError("Event title must be at least 3 characters.");
      return;
    }

    if (!description) {
      setActionError("Please enter an event description.");
      return;
    }

    if (description.length < 10) {
      setActionError("Description must be at least 10 characters.");
      return;
    }

    if (!categories.includes(formData.category)) {
      setActionError("Please select a valid event category.");
      return;
    }

    if (!image) {
      setActionError("Please enter an image URL.");
      return;
    }

    try {
      const imageUrl = new URL(image);

      if (!["http:", "https:"].includes(imageUrl.protocol)) {
        setActionError("Image URL must start with http:// or https://.");
        return;
      }
    } catch {
      setActionError("Please enter a valid image URL.");
      return;
    }

    if (!location) {
      setActionError("Please enter an event location.");
      return;
    }

    if (!date) {
      setActionError("Please select an event date.");
      return;
    }

    if (date <= getTodayDate()) {
      setActionError("Please select a future event date.");
      return;
    }

    const updatedData = {
      title,
      description,
      category: formData.category,
      image,
      location,
      date,
    };

    try {
      setSaving(true);
      setActionError("");
      setSuccess("");

      const response = await fetch(
        `${apiUrl}/api/events/${editingEvent._id}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedData),
        }
      );

      const result = await response.json();

      if (response.status === 401) {
        router.replace("/login");
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to update event."
        );
      }

      setEvents((previous) =>
        previous.map((event) =>
          event._id === editingEvent._id
            ? {
                ...event,
                ...updatedData,
                date: new Date(
                  `${updatedData.date}T12:00:00`
                ).toISOString(),
              }
            : event
        )
      );

      setEditingEvent(null);
      setSuccess("Event updated successfully!");
    } catch (err) {
      console.error("Update Event Error:", err);

      setActionError(
        err instanceof Error
          ? err.message
          : "Failed to update event."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this event?"
    );

    if (!confirmed || !apiUrl) return;

    try {
      setDeletingId(id);
      setActionError("");
      setSuccess("");

      const response = await fetch(`${apiUrl}/api/events/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const result = await response.json();

      if (response.status === 401) {
        router.replace("/login");
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to delete event."
        );
      }

      setEvents((previous) =>
        previous.filter((event) => event._id !== id)
      );

      setSuccess("Event deleted successfully!");
    } catch (err) {
      console.error("Delete Event Error:", err);

      setActionError(
        err instanceof Error
          ? err.message
          : "Failed to delete event."
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (isPending || !session?.user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7faf7] dark:bg-gray-950">
        <div className="text-center">
          <Loader2
            size={36}
            className="mx-auto animate-spin text-emerald-700 dark:text-emerald-400"
          />
          <p className="mt-4 text-sm font-semibold text-slate-500 dark:text-gray-400">
            Checking your login...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7faf7] transition-colors duration-300 dark:bg-gray-950">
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
            <p className="text-xs font-extrabold uppercase tracking-[2px] text-emerald-600 dark:text-emerald-400">
              Event Dashboard
            </p>

            <h2 className="mt-2 text-2xl font-black text-emerald-950 dark:text-white">
              Your Created Events
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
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
          {[
            { label: "Total Events", count: events.length },
            { label: "Upcoming Events", count: upcomingCount },
            { label: "Completed Events", count: completedCount },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-emerald-100 bg-white p-6 transition-colors dark:border-gray-800 dark:bg-gray-900"
            >
              <p className="text-sm font-semibold text-slate-500 dark:text-gray-400">
                {stat.label}
              </p>
              <h3 className="mt-3 text-3xl font-black text-emerald-900 dark:text-emerald-400">
                {stat.count}
              </h3>
            </div>
          ))}
        </div>

        {success && (
          <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
            {success}
          </div>
        )}

        {actionError && !editingEvent && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400">
            {actionError}
          </div>
        )}

        {/* SEARCH & FILTER */}
        <div className="mb-7 flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-white p-4 transition-colors dark:border-gray-800 dark:bg-gray-900 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-gray-500"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events by title or location..."
              className={`${inputClass} py-3.5 pl-12 pr-4`}
            />
          </div>

          <div className="relative sm:w-52">
            <Filter
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-700 dark:text-emerald-400"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={`${inputClass} appearance-none py-3.5 pl-11 pr-4 font-semibold`}
            >
              <option value="All">All Categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="rounded-2xl border border-emerald-100 bg-white px-5 py-20 text-center dark:border-gray-800 dark:bg-gray-900">
            <Loader2
              size={36}
              className="mx-auto animate-spin text-emerald-700 dark:text-emerald-400"
            />
            <p className="mt-4 text-sm font-semibold text-slate-500 dark:text-gray-400">
              Loading your events...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-white px-5 py-16 text-center dark:border-red-900 dark:bg-gray-900">
            <h3 className="text-xl font-extrabold text-red-700 dark:text-red-400">
              Unable to Load Events
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchMyEvents}
              className="mt-6 rounded-xl bg-emerald-800 px-6 py-3 text-sm font-bold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* EVENT LIST */}
        {!loading && !error && (
          <div className="space-y-5">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => {
                const isUpcoming =
                  new Date(event.date).getTime() >= now;

                return (
                  <article
                    key={event._id}
                    className="overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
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
                            <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                              {event.category}
                            </span>

                            <span
                              className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                                isUpcoming
                                  ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                                  : "bg-slate-100 text-slate-600 dark:bg-gray-800 dark:text-gray-300"
                              }`}
                            >
                              {isUpcoming ? "Upcoming" : "Completed"}
                            </span>
                          </div>

                          <h3 className="mt-4 text-xl font-black text-emerald-950 dark:text-white">
                            {event.title}
                          </h3>

                          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500 dark:text-gray-400">
                            {event.description}
                          </p>

                          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-500 dark:text-gray-400 sm:flex-row sm:gap-6">
                            <span className="flex items-center gap-2">
                              <CalendarDays size={17} className="text-emerald-700 dark:text-emerald-400" />
                              {formatDate(event.date)}
                            </span>

                            <span className="flex items-center gap-2">
                              <MapPin size={17} className="text-emerald-700 dark:text-emerald-400" />
                              {event.location}
                            </span>

                            <span className="flex items-center gap-2">
                              <Users size={17} className="text-emerald-700 dark:text-emerald-400" />
                              {event.joinedUsers?.length || 0} Joined
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 border-t border-emerald-50 pt-5 dark:border-gray-800">
                          <Link
                            href={`/events/${event._id}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 px-4 py-2.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-50 dark:border-emerald-900 dark:text-emerald-400 dark:hover:bg-emerald-950"
                          >
                            <Eye size={16} />
                            View
                          </Link>

                          <button
                            type="button"
                            onClick={() => openEditModal(event)}
                            className="inline-flex items-center gap-2 rounded-lg border border-blue-200 px-4 py-2.5 text-xs font-bold text-blue-700 transition hover:bg-blue-50 dark:border-blue-900 dark:text-blue-400 dark:hover:bg-blue-950"
                          >
                            <Pencil size={16} />
                            Edit
                          </button>

                          <button
                            type="button"
                            disabled={deletingId === event._id}
                            onClick={() => handleDelete(event._id)}
                            className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950"
                          >
                            {deletingId === event._id ? (
                              <Loader2 size={16} className="animate-spin" />
                            ) : (
                              <Trash2 size={16} />
                            )}
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="rounded-2xl border border-dashed border-emerald-200 bg-white px-5 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                  <CalendarDays size={30} />
                </div>

                <h3 className="mt-5 text-xl font-black text-emerald-950 dark:text-white">
                  No Events Found
                </h3>

                <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
                  {events.length === 0
                    ? "You have not created any events yet."
                    : "No events match your search. Try another filter."}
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
        )}
      </section>

      {/* EDIT MODAL */}
      {editingEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl border border-transparent bg-white p-6 shadow-2xl dark:border-gray-700 dark:bg-gray-900 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-emerald-950 dark:text-white">
                  Edit Event
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                  Update your event information.
                </p>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                disabled={saving}
                className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 disabled:opacity-50 dark:text-gray-400 dark:hover:bg-gray-800"
                aria-label="Close edit form"
              >
                <X size={22} />
              </button>
            </div>

            {actionError && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400">
                {actionError}
              </div>
            )}

            <form onSubmit={handleUpdate} noValidate className="space-y-5">
              <div>
                <label className={labelClass}>Event Title</label>
                <input
                  value={formData.title}
                  onChange={(e) => {
                    setFormData({ ...formData, title: e.target.value });
                    setActionError("");
                  }}
                  placeholder="Enter event title"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Description</label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => {
                    setFormData({ ...formData, description: e.target.value });
                    setActionError("");
                  }}
                  placeholder="Describe your event"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => {
                      setFormData({ ...formData, category: e.target.value });
                      setActionError("");
                    }}
                    className={inputClass}
                  >
                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Event Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => {
                      setFormData({ ...formData, date: e.target.value });
                      setActionError("");
                    }}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Location</label>
                <input
                  value={formData.location}
                  onChange={(e) => {
                    setFormData({ ...formData, location: e.target.value });
                    setActionError("");
                  }}
                  placeholder="Enter event location"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Image URL</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => {
                    setFormData({ ...formData, image: e.target.value });
                    setActionError("");
                  }}
                  placeholder="https://example.com/image.jpg"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 dark:border-gray-800 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <Save size={17} />
                  )}
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
