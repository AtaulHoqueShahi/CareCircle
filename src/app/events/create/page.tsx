
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Image as ImageIcon,
  Type,
  FileText,
  HeartHandshake,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const categories = [
  "Donation",
  "Education",
  "Plantation",
  "Health",
  "Cleanup",
  "Other",
];

function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function CreateEventPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Donation");
  const [image, setImage] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    if (loading) return;

    if (!title.trim()) {
      setError("Please enter an event title.");
      return;
    }

    if (title.trim().length < 3) {
      setError("Event title must be at least 3 characters.");
      return;
    }

    if (!description.trim()) {
      setError("Please enter an event description.");
      return;
    }

    if (description.trim().length < 10) {
      setError("Description must be at least 10 characters.");
      return;
    }

    if (!image.trim()) {
      setError("Please enter an event image URL.");
      return;
    }

    try {
      const imageUrl = new URL(image.trim());

      if (!["http:", "https:"].includes(imageUrl.protocol)) {
        setError("Please enter a valid HTTP or HTTPS image URL.");
        return;
      }
    } catch {
      setError("Please enter a valid image URL.");
      return;
    }

    if (!location.trim()) {
      setError("Please enter an event location.");
      return;
    }

    if (!date) {
      setError("Please select an event date.");
      return;
    }

    if (date <= getTodayDate()) {
      setError("Please select a future event date.");
      return;
    }

    const apiUrl = process.env.NEXT_PUBLIC_AUTH_URL;

    if (!apiUrl) {
      setError("API URL is not configured.");
      return;
    }

    try {
      setLoading(true);

      const baseUrl = apiUrl.replace(/\/+$/, "");

      const response = await fetch(`${baseUrl}/api/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          category,
          image: image.trim(),
          location: location.trim(),
          date,
        }),
      });

      const result = await response.json();

      if (response.status === 401) {
        router.push("/login");
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to create event. Please try again."
        );
      }

      setSuccess(true);
      router.push("/events");
      router.refresh();
    } catch (err) {
      console.error("Create Event Error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-emerald-100 bg-[#fbfdfb] px-4 py-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500 dark:focus:ring-emerald-900";

  const labelClass =
    "mb-2 flex items-center gap-2 text-sm font-bold text-emerald-950 dark:text-gray-200";

  return (
    <main className="min-h-screen bg-[#f7faf7] transition-colors duration-300 dark:bg-gray-950">
      <section className="bg-[#073d2b] px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-200 hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to Events
          </Link>

          <div className="mt-9 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
            <HeartHandshake size={30} />
          </div>

          <p className="mt-6 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[3px] text-emerald-300">
            <Sparkles size={15} />
            Create Something Meaningful
          </p>

          <h1 className="mt-4 text-3xl font-black text-white sm:text-5xl">
            Create a Community Event
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-emerald-100/75 sm:text-base">
            Bring people together, inspire kindness and make a positive
            difference in your community.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
        <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm transition-colors duration-300 dark:border-gray-800 dark:bg-gray-900 sm:p-10">
          <div className="border-b border-emerald-100 pb-6 dark:border-gray-800">
            <p className="text-xs font-extrabold uppercase tracking-[3px] text-emerald-600 dark:text-emerald-400">
              Event Information
            </p>

            <h2 className="mt-3 text-2xl font-black text-emerald-950 dark:text-white">
              Tell us about your event
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
              Fill in the information below to create your community event.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 space-y-7"
          >
            <div>
              <label className={labelClass}>
                <Type size={17} className="text-emerald-600 dark:text-emerald-400" />
                Event Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your event title"
                maxLength={100}
                disabled={loading}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                <FileText size={17} className="text-emerald-600 dark:text-emerald-400" />
                Event Description
              </label>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your event and its purpose..."
                rows={5}
                maxLength={2000}
                disabled={loading}
                className={`${inputClass} resize-none`}
              />

              <p className="mt-2 text-right text-xs text-slate-400 dark:text-gray-500">
                {description.length}/2000
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-emerald-950 dark:text-gray-200">
                Event Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                disabled={loading}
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
              <label className={labelClass}>
                <ImageIcon size={17} className="text-emerald-600 dark:text-emerald-400" />
                Event Image URL
              </label>

              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://example.com/event-image.jpg"
                disabled={loading}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                <MapPin size={17} className="text-emerald-600 dark:text-emerald-400" />
                Event Location
              </label>

              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter event location"
                disabled={loading}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                <CalendarDays size={17} className="text-emerald-600 dark:text-emerald-400" />
                Event Date
              </label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                disabled={loading}
                className={inputClass}
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400"
              >
                {error}
              </div>
            )}

            {success && (
              <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
                <CheckCircle2 size={20} className="shrink-0" />
                Event created successfully!
              </div>
            )}

            <div className="flex flex-col gap-3 border-t border-emerald-100 pt-7 dark:border-gray-800 sm:flex-row">
              <button
                type="submit"
                disabled={loading}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-6 py-4 text-sm font-extrabold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <HeartHandshake size={19} />
                {loading ? "Creating Event..." : "Create Event"}
              </button>

              <button
                type="button"
                onClick={() => router.push("/events")}
                disabled={loading}
                className="rounded-xl border border-emerald-200 px-7 py-4 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50 disabled:opacity-60 dark:border-gray-700 dark:text-emerald-400 dark:hover:bg-gray-800"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-400 dark:text-gray-500">
          Every small initiative can create a big change. Thank you for
          making a difference!
        </p>
      </section>
    </main>
  );
}
